import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

// Microphone SVG Icon Component
const MicIcon = ({ className }) => (
  <svg 
    className={className}
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="23"></line>
    <line x1="8" y1="23" x2="16" y2="23"></line>
  </svg>
);

// Microphone Off Icon Component
const MicOffIcon = ({ className }) => (
  <svg 
    className={className}
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <line x1="1" y1="1" x2="23" y2="23"></line>
    <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"></path>
    <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"></path>
    <line x1="12" y1="19" x2="12" y2="23"></line>
    <line x1="8" y1="23" x2="16" y2="23"></line>
  </svg>
);

export default function VoiceAssistant() {
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const [text, setText] = useState("");
  const [response, setResponse] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setText("Listening...");
    };

    recognition.onresult = (event) => {
      const current = event.resultIndex;
      const transcript = event.results[current][0].transcript;
      
      if (event.results[current].isFinal) {
        setText(transcript);
        setIsProcessing(true);
        
        // Generate response
        const aiResponse = generateResponse(transcript);
        setResponse(aiResponse);
        
        // Speak response
        speak(aiResponse);
        setIsProcessing(false);
      } else {
        setText(transcript + "...");
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setListening(false);
      setText("Error occurred. Please try again.");
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (listening && recognitionRef.current) {
      recognitionRef.current.start();
    }
  }, [listening]);

  const generateResponse = (input) => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
      return "Hello! How can I assist you today?";
    } else if (lowerInput.includes("time")) {
      return `The current time is ${new Date().toLocaleTimeString()}`;
    } else if (lowerInput.includes("date")) {
      return `Today is ${new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}`;
    } else if (lowerInput.includes("weather")) {
      return "I don't have access to weather data yet, but I'd be happy to help with other questions!";
    } else if (lowerInput.includes("your name") || lowerInput.includes("who are you")) {
      return "I am VoiceAI, your personal voice assistant.";
    } else if (lowerInput.includes("thank")) {
      return "You're welcome! Happy to help!";
    } else if (lowerInput.includes("bye") || lowerInput.includes("goodbye")) {
      return "Goodbye! Have a great day!";
    } else {
      return `You said: "${input}". I'm still learning, but I'm here to help!`;
    }
  };

  const speak = (msg) => {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(msg);
    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;
    window.speechSynthesis.speak(speech);
  };

  const toggleListening = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
    } else {
      setText("");
      setResponse("");
      setListening(true);
    }
  };

  return (
    <div className="assistant-container">
      {/* Back to Home Button - Top Right */}
      <button onClick={() => navigate('/')} className="back-home-btn">
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        Back to Home
      </button>

      <div className="assistant-wrapper">
        {/* Header */}
        <div className="assistant-header fade-in">
          <h1>Voice Assistant</h1>
          <p className="subtitle">Click the microphone and start speaking</p>
        </div>

        {/* Main Card */}
        <div className="assistant-card slide-up">
          {/* Display Box */}
          <div className="display-box">
            <p className="display-text">
              {text || "Say something..."}
            </p>
          </div>

          {/* Response Box */}
          {response && (
            <div className="response-box fade-in-up">
              <div className="response-content">
                <span className="response-icon">🔊</span>
                <p className="response-text">{response}</p>
              </div>
            </div>
          )}

          {/* Microphone Button */}
          <div className="mic-section">
            <button
              onClick={toggleListening}
              disabled={isProcessing}
              className={`mic-btn ${listening ? 'active' : ''} ${isProcessing ? 'disabled' : ''}`}
            >
              {listening ? (
                <MicIcon className="mic-icon pulse" />
              ) : (
                <MicOffIcon className="mic-icon" />
              )}
              
              {listening && <span className="ping-circle" />}
            </button>

            <p className="mic-status">
              {listening ? "🎙️ Listening..." : isProcessing ? "⏳ Processing..." : "Click to speak"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}