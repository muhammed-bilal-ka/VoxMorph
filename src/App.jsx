import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Upload, Play, Download, Settings, Wind, Bot, Baby, Scissors, Sparkles, User, Users, Palette, Trash2, Move, Text, CaseSensitive, PaintBucket, Minimize2 } from 'lucide-react';

// ShadCN-like component styles (defined in-line for single-file structure)
const components = {
  button: "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  buttonPrimary: "bg-sky-500 text-white hover:bg-sky-500/90",
  buttonSecondary: "bg-gray-100 text-gray-900 hover:bg-gray-100/80",
  buttonDestructive: "bg-red-500 text-white hover:bg-red-500/90",
  card: "rounded-xl border bg-white text-card-foreground shadow-sm",
  cardHeader: "flex flex-col space-y-1.5 p-6",
  cardTitle: "text-2xl font-semibold leading-none tracking-tight",
  cardDescription: "text-sm text-muted-foreground",
  cardContent: "p-6 pt-0",
  cardFooter: "flex items-center p-6 pt-0",
  input: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  select: "h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  label: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  slider: "relative flex w-full touch-none select-none items-center",
};

// Main App Component
const App = () => {
  const [page, setPage] = useState('landing');

  const renderPage = () => {
    switch (page) {
      case 'voice':
        return <VoiceLab />;
      case 'text':
        return <TextLab />;
      default:
        return <LandingPage setPage={setPage} />;
    }
  };
  
  const Header = () => (
    <header className="py-4 px-6 md:px-10 bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setPage('landing')}
        >
          <div className="p-2 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-lg">
            <Wind className="text-white" size={24}/>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">VoxMorph</h1>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <button onClick={() => setPage('voice')} className="font-medium text-gray-600 hover:text-sky-500 transition-colors">Voice Lab</button>
          <button onClick={() => setPage('text')} className="font-medium text-gray-600 hover:text-sky-500 transition-colors">Text Lab</button>
        </nav>
      </div>
    </header>
  );

  const Footer = () => (
    <footer className="py-6 px-6 md:px-10 bg-gray-50 border-t">
      <div className="container mx-auto text-center text-gray-500">
        <p>&copy; 2025 VoxMorph. All Rights Reserved.</p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:text-sky-500">About</a>
          <a href="#" className="hover:text-sky-500">Contact</a>
          <a href="#" className="hover:text-sky-500">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased text-gray-900">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
         <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

// Landing Page Component
const LandingPage = ({ setPage }) => {
    return (
        <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-800">Transform Voices. Create Stickers.</h2>
            <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                Unleash your creativity with powerful, easy-to-use tools. Express yourself in a whole new way.
            </p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                    <div onClick={() => setPage('voice')} className={`${components.card} cursor-pointer overflow-hidden text-left`}>
                        <div className="p-6 bg-gradient-to-br from-sky-100 to-sky-200">
                           <Mic className="h-12 w-12 text-sky-600" />
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold">Voice Lab</h3>
                            <p className="mt-2 text-gray-600">Modify your voice with fun effects. From robots to aliens, find your new sound.</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                    <div onClick={() => setPage('text')} className={`${components.card} cursor-pointer overflow-hidden text-left`}>
                        <div className="p-6 bg-gradient-to-br from-emerald-100 to-emerald-200">
                            <Scissors className="h-12 w-12 text-emerald-600" />
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold">Text Lab</h3>
                            <p className="mt-2 text-gray-600">Design custom text stickers. Perfect for memes, chats, and personalizing content.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};


// Voice Lab Component
const VoiceLab = () => {
  const [audioFile, setAudioFile] = useState(null);
  const [originalUrl, setOriginalUrl] = useState('');
  const [transformedUrl, setTransformedUrl] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transformation, setTransformation] = useState('robot');
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const transformations = {
    male: { pitch: 0.8, reverb: 0.1, description: 'Deeper, resonant tone.' },
    female: { pitch: 1.2, reverb: 0.1, description: 'Lighter, higher-pitched.' },
    child: { pitch: 1.5, reverb: 0.05, description: 'Very high pitch.' },
    deep: { pitch: 0.6, reverb: 0.4, description: 'Extremely low, booming voice.' },
    'high-pitch': { pitch: 1.8, reverb: 0, description: 'Chipmunk-like sound.' },
    robot: { pitch: 0.9, distortion: 30, description: 'Metallic and distorted.' },
    cartoon: { pitch: 1.4, reverb: 0.2, description: 'Bouncy and animated.' },
    alien: { pitch: 1.1, reverb: 0.8, distortion: 10, description: 'Ethereal with an echo.' },
  };
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAudioFile(file);
      setOriginalUrl(URL.createObjectURL(file));
      setTransformedUrl('');
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    } else {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          mediaRecorderRef.current = new MediaRecorder(stream);
          mediaRecorderRef.current.ondataavailable = e => {
            audioChunksRef.current.push(e.data);
          };
          mediaRecorderRef.current.onstop = () => {
            const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
            const audioUrl = URL.createObjectURL(audioBlob);
            setAudioFile(new File([audioBlob], "recording.wav"));
            setOriginalUrl(audioUrl);
            setTransformedUrl('');
            audioChunksRef.current = [];
            // Stop mic track
            stream.getTracks().forEach(track => track.stop());
          };
          audioChunksRef.current = [];
          mediaRecorderRef.current.start();
          setIsRecording(true);
        })
        .catch(err => console.error("Mic access denied:", err));
    }
  };

  const transformAudio = async () => {
    if (!audioFile) return;
    setIsProcessing(true);
    setTransformedUrl('');

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const arrayBuffer = await audioFile.arrayBuffer();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

    const offlineContext = new OfflineAudioContext(audioBuffer.numberOfChannels, audioBuffer.length, audioBuffer.sampleRate);
    
    const source = offlineContext.createBufferSource();
    source.buffer = audioBuffer;
    
    const selectedTransform = transformations[transformation];
    source.playbackRate.value = selectedTransform.pitch;

    let currentNode = source;

    // Distortion for Robot/Alien
    if (selectedTransform.distortion) {
        const distortion = offlineContext.createWaveShaper();
        const amount = selectedTransform.distortion;
        const n_samples = 44100;
        const curve = new Float32Array(n_samples);
        const deg = Math.PI / 180;
        for (let i = 0; i < n_samples; ++i) {
            const x = i * 2 / n_samples - 1;
            curve[i] = (3 + amount) * x * 20 * deg / (Math.PI + amount * Math.abs(x));
        }
        distortion.curve = curve;
        distortion.oversample = '4x';
        currentNode.connect(distortion);
        currentNode = distortion;
    }

    // Reverb for others
    if (selectedTransform.reverb > 0) {
        const convolver = offlineContext.createConvolver();
        const reverbTime = 2;
        const decay = 2;
        const impulseLength = offlineContext.sampleRate * reverbTime;
        const impulse = offlineContext.createBuffer(2, impulseLength, offlineContext.sampleRate);
        const impulseL = impulse.getChannelData(0);
        const impulseR = impulse.getChannelData(1);
        for (let i = 0; i < impulseLength; i++) {
            impulseL[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / impulseLength, decay);
            impulseR[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / impulseLength, decay);
        }
        convolver.buffer = impulse;
        
        const wetGain = offlineContext.createGain();
        wetGain.gain.value = selectedTransform.reverb;
        
        currentNode.connect(convolver);
        convolver.connect(wetGain);
        wetGain.connect(offlineContext.destination);

        const dryGain = offlineContext.createGain();
        dryGain.gain.value = 1 - selectedTransform.reverb;
        currentNode.connect(dryGain);
        dryGain.connect(offlineContext.destination);
    } else {
        currentNode.connect(offlineContext.destination);
    }

    source.start(0);

    const renderedBuffer = await offlineContext.startRendering();
    const wav = bufferToWave(renderedBuffer);
    const blob = new Blob([wav], { type: 'audio/wav' });
    setTransformedUrl(URL.createObjectURL(blob));
    setIsProcessing(false);
  };
  
  // Future Scope:
  // - AI-generated voices (integrate RVC/so-vits-svc backend).
  // - Social sharing of transformed audio.
  
  return (
    <div className={`${components.card} max-w-2xl mx-auto`}>
      <div className={components.cardHeader}>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-lg inline-flex">
            <Sparkles className="text-white" size={24}/>
          </div>
          <div>
            <h2 className={components.cardTitle}>Voice Transformation Lab</h2>
            <p className={components.cardDescription}>Upload or record audio to apply voice effects.</p>
          </div>
        </div>
      </div>
      <div className={components.cardContent}>
        <div className="space-y-6">
          {/* Step 1: Input */}
          <div>
            <label className={`${components.label} font-bold text-lg`}>Step 1: Provide Your Audio</label>
            <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              <label htmlFor="audio-upload" className={`${components.button} ${components.buttonSecondary} cursor-pointer`}>
                <Upload className="mr-2 h-4 w-4" /> Upload File
                <input id="audio-upload" type="file" accept="audio/wav, audio/mp3" className="sr-only" onChange={handleFileChange} />
              </label>
              <button onClick={toggleRecording} className={`${components.button} ${isRecording ? components.buttonDestructive : components.buttonSecondary}`}>
                <Mic className="mr-2 h-4 w-4" /> {isRecording ? 'Stop Recording' : 'Record Audio'}
              </button>
            </div>
            {isRecording && <p className="text-sm text-red-500 mt-2 animate-pulse">Recording... Click again to stop.</p>}
          </div>

          {/* Step 2: Configure */}
          <div className={`${!originalUrl && 'opacity-50 pointer-events-none'}`}>
            <label htmlFor="transformation-select" className={`${components.label} font-bold text-lg`}>Step 2: Choose a Transformation</label>
            <select
                id="transformation-select"
                value={transformation}
                onChange={e => setTransformation(e.target.value)}
                className={`mt-2 ${components.select} appearance-none bg-white`}
            >
              {Object.keys(transformations).map(key => (
                <option key={key} value={key} className="capitalize">{key.replace('-', ' ')}</option>
              ))}
            </select>
            <p className="text-sm text-gray-500 mt-1">{transformations[transformation].description}</p>
          </div>

          {/* Step 3: Transform & Listen */}
          <div>
             <label className={`${components.label} font-bold text-lg`}>Step 3: Generate & Preview</label>
             <div className="mt-2">
                <button onClick={transformAudio} disabled={!audioFile || isProcessing} className={`${components.button} ${components.buttonPrimary} w-full`}>
                  {isProcessing ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" /> Transform Audio
                    </>
                  )}
                </button>
             </div>
             
             <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <h4 className="font-semibold mb-2">Original</h4>
                    {originalUrl ? <audio controls src={originalUrl} className="w-full"></audio> : <div className="h-12 bg-gray-200 rounded-md flex items-center justify-center text-sm text-gray-500">No audio loaded</div>}
                 </div>
                 <div>
                    <h4 className="font-semibold mb-2">Transformed</h4>
                    {transformedUrl ? (
                      <>
                        <audio controls src={transformedUrl} className="w-full"></audio>
                        <a href={transformedUrl} download={`transformed-${transformation}.wav`} className={`${components.button} ${components.buttonSecondary} w-full mt-2`}>
                          <Download className="mr-2 h-4 w-4" /> Download
                        </a>
                      </>
                    ) : <div className="h-12 bg-gray-200 rounded-md flex items-center justify-center text-sm text-gray-500">Transform audio to preview</div>}
                 </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Text Lab Component
const TextLab = () => {
  const canvasRef = useRef(null);
  const [text, setText] = useState("Hello World");
  const [fontFamily, setFontFamily] = useState("Arial");
  const [fontSize, setFontSize] = useState(60);
  const [fontColor, setFontColor] = useState("#334155"); // slate-700
  const [borderColor, setBorderColor] = useState("#000000");
  const [borderWidth, setBorderWidth] = useState(2);
  const [hasBackground, setHasBackground] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");

  // Sticker state
  const [sticker, setSticker] = useState({ x: 50, y: 100, width: 0, height: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(null); // null, 'br' (bottom-right)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const fonts = ["Arial", "Verdana", "Georgia", "Courier New", "Comic Sans MS", "Impact"];

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Grid background
    const gridSize = 20;
    ctx.strokeStyle = '#e2e8f0'; // slate-200
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    // Configure text styles
    ctx.font = `${fontSize}px ${fontFamily}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    // Measure text
    const metrics = ctx.measureText(text);
    const textWidth = metrics.width;
    const textHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    
    const padding = 20;
    const boxWidth = textWidth + padding;
    const boxHeight = textHeight + padding;
    
    // Update sticker dimensions if not resizing
    if (!isResizing) {
      setSticker(prev => ({ ...prev, width: boxWidth, height: boxHeight }));
    }

    // Draw background
    if (hasBackground) {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(sticker.x, sticker.y, sticker.width, sticker.height);
    }
    
    // Draw text with border
    ctx.lineWidth = borderWidth * 2; // to get correct visual width
    ctx.strokeStyle = borderColor;
    ctx.fillStyle = fontColor;
    
    if (borderWidth > 0) {
      ctx.strokeText(text, sticker.x + padding / 2, sticker.y + padding / 2);
    }
    ctx.fillText(text, sticker.x + padding / 2, sticker.y + padding / 2);

    // Draw selection box and resize handle
    ctx.strokeStyle = '#0ea5e9'; // sky-500
    ctx.lineWidth = 2;
    ctx.strokeRect(sticker.x, sticker.y, sticker.width, sticker.height);
    
    const handleSize = 10;
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(sticker.x + sticker.width - handleSize / 2, sticker.y + sticker.height - handleSize / 2, handleSize, handleSize);

  }, [text, fontFamily, fontSize, fontColor, borderColor, borderWidth, hasBackground, backgroundColor, sticker.x, sticker.y, sticker.width, sticker.height, isResizing]);

  useEffect(() => {
    draw();
  }, [draw]);
  
  const handleMouseDown = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const handleSize = 10;
    const handleX = sticker.x + sticker.width;
    const handleY = sticker.y + sticker.height;
    
    // Check if resizing
    if (mouseX > handleX - handleSize && mouseX < handleX + handleSize &&
        mouseY > handleY - handleSize && mouseY < handleY + handleSize) {
      setIsResizing('br');
    } 
    // Check if dragging
    else if (mouseX > sticker.x && mouseX < sticker.x + sticker.width &&
             mouseY > sticker.y && mouseY < sticker.y + sticker.height) {
      setIsDragging(true);
      setDragStart({ x: mouseX - sticker.x, y: mouseY - sticker.y });
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging && !isResizing) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (isDragging) {
      setSticker(prev => ({ ...prev, x: mouseX - dragStart.x, y: mouseY - dragStart.y }));
    }

    if (isResizing) {
      const newWidth = mouseX - sticker.x;
      const newHeight = mouseY - sticker.y;
      const ctx = canvas.getContext('2d');
      ctx.font = `${fontSize}px ${fontFamily}`;
      const metrics = ctx.measureText(text);
      const aspectRatio = metrics.width / (metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent);
      
      const newFontSize = (newWidth / aspectRatio) * 0.75; // Adjust based on observation
      setFontSize(Math.max(10, newFontSize)); // Min font size 10
    }
  };
  
  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(null);
  };
  
  const handleMouseLeave = () => {
    setIsDragging(false);
    setIsResizing(null);
  };
  
  const exportAsPng = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    const tempFont = `${fontSize}px ${fontFamily}`;
    ctx.font = tempFont;
    const metrics = ctx.measureText(text);
    const textWidth = metrics.width;
    const textHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    const padding = 20;

    canvas.width = textWidth + padding;
    canvas.height = textHeight + padding;

    ctx.font = tempFont;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    if (hasBackground) {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    
    ctx.lineWidth = borderWidth * 2;
    ctx.strokeStyle = borderColor;
    ctx.fillStyle = fontColor;
    
    if (borderWidth > 0) {
      ctx.strokeText(text, padding / 2, padding / 2);
    }
    ctx.fillText(text, padding / 2, padding / 2);

    const link = document.createElement('a');
    link.download = 'sticker.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  
  const resetSticker = () => {
      setText("Hello World");
      setFontFamily("Arial");
      setFontSize(60);
      setFontColor("#334155");
      setBorderColor("#000000");
      setBorderWidth(2);
      setHasBackground(false);
      setBackgroundColor("#ffffff");
      setSticker({ x: 50, y: 100, width: 0, height: 0 });
  };
  
  // Future Scope:
  // - AI-generated stickers based on text prompts.
  // - Auto-sync sticker animation with voice analysis.
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className={`${components.card} lg:col-span-1 h-fit`}>
        <div className={components.cardHeader}>
            <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-lg inline-flex">
                    <Palette className="text-white" size={24}/>
                </div>
                <div>
                    <h2 className={components.cardTitle}>Sticker Controls</h2>
                    <p className={components.cardDescription}>Customize your text sticker.</p>
                </div>
            </div>
        </div>
        <div className={`${components.cardContent} space-y-4`}>
          <div>
            <label htmlFor="text-input" className={components.label}><Text className="inline-block mr-1 h-4 w-4"/> Text</label>
            <input id="text-input" type="text" value={text} onChange={e => setText(e.target.value)} className={components.input} />
          </div>
          <div>
            <label htmlFor="font-family" className={components.label}><CaseSensitive className="inline-block mr-1 h-4 w-4"/> Font Family</label>
            <select id="font-family" value={fontFamily} onChange={e => setFontFamily(e.target.value)} className={`${components.select} appearance-none bg-white`}>
              {fonts.map(font => <option key={font} value={font}>{font}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="font-size" className={components.label}><Minimize2 className="inline-block mr-1 h-4 w-4"/> Font Size: {fontSize}px</label>
            <input id="font-size" type="range" min="10" max="200" value={fontSize} onChange={e => setFontSize(parseInt(e.target.value))} className={`${components.slider} w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer`} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="font-color" className={components.label}>Color</label>
              <input id="font-color" type="color" value={fontColor} onChange={e => setFontColor(e.target.value)} className="w-full h-10 p-1 border rounded-md" />
            </div>
            <div>
              <label htmlFor="border-color" className={components.label}>Border</label>
              <input id="border-color" type="color" value={borderColor} onChange={e => setBorderColor(e.target.value)} className="w-full h-10 p-1 border rounded-md" />
            </div>
          </div>
          <div>
            <label htmlFor="border-width" className={components.label}>Border Width: {borderWidth}px</label>
            <input id="border-width" type="range" min="0" max="20" value={borderWidth} onChange={e => setBorderWidth(parseInt(e.target.value))} className={`${components.slider} w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer`} />
          </div>
          <div>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={hasBackground} onChange={e => setHasBackground(e.target.checked)} className="h-4 w-4 rounded" />
              <span className={components.label}>Background</span>
            </label>
            {hasBackground && (
              <input type="color" value={backgroundColor} onChange={e => setBackgroundColor(e.target.value)} className="w-full h-10 p-1 border rounded-md mt-2" />
            )}
          </div>
          <div className="pt-4 flex flex-col space-y-2">
            <button onClick={exportAsPng} className={`${components.button} ${components.buttonPrimary}`}>
              <Download className="mr-2 h-4 w-4"/> Export as PNG
            </button>
            <button onClick={resetSticker} className={`${components.button} ${components.buttonSecondary}`}>
              <Trash2 className="mr-2 h-4 w-4"/> Reset
            </button>
          </div>
        </div>
      </div>
      <div className={`${components.card} lg:col-span-2 p-4`}>
        <canvas 
          ref={canvasRef}
          className="w-full h-[60vh] rounded-lg cursor-grab"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        />
      </div>
    </div>
  );
};


// Helper function to convert AudioBuffer to a WAV file (Blob)
function bufferToWave(abuffer) {
  let numOfChan = abuffer.numberOfChannels,
    len = abuffer.length * numOfChan * 2 + 44,
    buffer = new ArrayBuffer(len),
    view = new DataView(buffer),
    channels = [],
    i,
    sample,
    offset = 0,
    pos = 0;

  // write WAVE header
  setUint32(0x46464952); // "RIFF"
  setUint32(len - 8); // file length - 8
  setUint32(0x45564157); // "WAVE"

  setUint32(0x20746d66); // "fmt " chunk
  setUint32(16); // length = 16
  setUint16(1); // PCM (uncompressed)
  setUint16(numOfChan);
  setUint32(abuffer.sampleRate);
  setUint32(abuffer.sampleRate * 2 * numOfChan); // avg. bytes/sec
  setUint16(numOfChan * 2); // block-align
  setUint16(16); // 16-bit
  
  setUint32(0x61746164); // "data" - chunk
  setUint32(len - pos - 4); // chunk length

  // write interleaved data
  for (i = 0; i < abuffer.numberOfChannels; i++)
    channels.push(abuffer.getChannelData(i));

  while (pos < len) {
    for (i = 0; i < numOfChan; i++) {
      sample = Math.max(-1, Math.min(1, channels[i][offset])); // clamp
      sample = (0.5 + sample < 0 ? sample * 32768 : sample * 32767) | 0; // scale to 16-bit signed int
      view.setInt16(pos, sample, true); // write 16-bit sample
      pos += 2;
    }
    offset++;
  }

  return buffer;

  function setUint16(data) {
    view.setUint16(pos, data, true);
    pos += 2;
  }

  function setUint32(data) {
    view.setUint32(pos, data, true);
    pos += 4;
  }
}

export default App;
