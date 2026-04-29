import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FileUp, CheckCircle2, AlertCircle, 
  ChevronLeft, FileText, Image as ImageIcon,
  Trash2, Eye, ShieldCheck, Camera, UploadCloud,
  X, RotateCcw
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { apiService } from '../services/apiService';

const documents = [
  { id: 1, name: 'Bank Passbook Copy', note: 'Front page — name, account number, IFSC visible.' },
  { id: 2, name: 'Aadhaar Card (Front Side)', note: 'Clear scanned copy of the front side.' },
  { id: 13, name: 'Aadhaar Card (Back Side)', note: 'Clear scanned copy of the back side.' },
  { id: 3, name: 'Bonafide Certificate', note: 'Issued by current institution for the current academic year.' },
  { id: 4, name: 'Enrollment Receipt', note: 'Proof of current course enrollment.' },
  { id: 5, name: 'SSLC Certificate', note: 'Class 10 final certificate.' },
  { id: 6, name: 'Plus Two Certificate', note: 'Class 12 certificate.' },
  { id: 7, name: 'Income Certificate', note: 'Issued by a competent authority.' },
  { id: 8, name: 'College ID Card', note: 'Current valid ID issued by the institution.' },
  { id: 9, name: 'Recommendation Letter', note: 'From any recognised local government body.' },
  { id: 10, name: 'Mark Sheets', note: 'All relevant academic year mark sheets.' },
  { id: 11, name: 'Reference Letter', note: 'From one of: SYS, SSF, or Kerala Muslim Jama\'ath.' },
  { id: 12, name: 'Passport Size Photo', note: 'Recent, formal, colour photograph. Max 500 KB.' },
];

export const DocumentUploadPage: React.FC = () => {
  const navigate = useNavigate();
  const [uploads, setUploads] = useState<Record<number, File | null>>({});
  const [previews, setUploadPreviews] = useState<Record<number, string>>({});
  const [dragActive, setDragActive] = useState<Record<number, boolean>>({});
  const [cameraActiveId, setCameraActiveId] = useState<number | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' }, 
        audio: false 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please ensure you have given permission.");
      setCameraActiveId(null);
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach(track => track.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current && cameraActiveId !== null) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(video, 0, 0);
      
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], `capture_${Date.now()}.jpg`, { type: 'image/jpeg' });
          processFile(cameraActiveId, file);
          setCameraActiveId(null);
        }
      }, 'image/jpeg', 0.9);
    }
  };

  useEffect(() => {
    if (cameraActiveId !== null) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [cameraActiveId]);

  const processFile = async (id: number, file: File) => {
    if (file && (file.type.includes('image') || file.type.includes('pdf'))) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size exceeds 2MB limit.');
        return;
      }

      const docName = documents.find(d => d.id === id)?.name || 'Unknown Document';
      
      try {
        setUploads(prev => ({ ...prev, [id]: file }));
        const reader = new FileReader();
        reader.onloadend = () => {
          setUploadPreviews(prev => ({ ...prev, [id]: reader.result as string }));
        };
        reader.readAsDataURL(file);

        // Upload to real backend
        await apiService.uploadDocument(docName, file);

        // Persist uploaded document names for summary
        const currentUploaded = JSON.parse(localStorage.getItem('uploadedDocuments') || '[]');
        if (!currentUploaded.includes(docName)) {
          localStorage.setItem('uploadedDocuments', JSON.stringify([...currentUploaded, docName]));
        }
      } catch (err: any) {
        alert(`Failed to upload ${docName}: ${err.message}`);
        removeFile(id);
      }
    }
  };

  const handleFileChange = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) processFile(id, file);
  };

  const handleDrag = (id: number, e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(prev => ({ ...prev, [id]: true }));
    } else if (e.type === "dragleave") {
      setDragActive(prev => ({ ...prev, [id]: false }));
    }
  };

  const handleDrop = (id: number, e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(prev => ({ ...prev, [id]: false }));
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(id, file);
  };

  const removeFile = (id: number) => {
    const newUploads = { ...uploads };
    delete newUploads[id];
    setUploads(newUploads);
    const newPreviews = { ...previews };
    delete newPreviews[id];
    setUploadPreviews(newPreviews);

    // Update localStorage
    const docName = documents.find(d => d.id === id)?.name;
    if (docName) {
      const currentUploaded = JSON.parse(localStorage.getItem('uploadedDocuments') || '[]');
      localStorage.setItem('uploadedDocuments', JSON.stringify(currentUploaded.filter((name: string) => name !== docName)));
    }
  };

  const allUploaded = Object.keys(uploads).length === documents.length;

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white border-b border-outline-variant h-16 sticky top-0 z-50">
        <div className="max-w-container mx-auto px-lg h-full flex items-center justify-between">
          <div className="flex items-center gap-md">
            <Button variant="secondary" className="h-9 px-3 border-none" onClick={() => navigate('/student')}>
              <ChevronLeft size={20} />
            </Button>
            <div className="h-8 w-px bg-outline-variant" />
            <h1 className="font-bold text-lg">Phase 2: Document Upload</h1>
          </div>
          <div className="flex items-center gap-sm">
            <Badge variant={allUploaded ? 'success' : 'warning'}>
              {Object.keys(uploads).length} / {documents.length} Uploaded
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-container mx-auto px-lg py-xl pb-32">
        <div className="grid lg:grid-cols-[1fr_320px] gap-xl">
          {/* Upload Grid */}
          <div className="space-y-lg">
            <div className="p-lg bg-primary/5 border border-primary/10 rounded-2xl flex gap-md items-start">
              <ShieldCheck className="text-primary shrink-0 mt-1" size={24} />
              <div>
                <h2 className="font-bold text-primary">Security & Requirements</h2>
                <p className="text-sm text-on-surface-variant leading-relaxed mt-1">
                  All documents must be uploaded as clear, readable scanned copies in **PDF, JPG, or PNG** format. 
                  Maximum file size per document is **2 MB**.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-lg">
              {documents.map((doc) => (
                <div key={doc.id} className={`p-lg bg-white rounded-2xl border transition-all ${
                  uploads[doc.id] ? 'border-green-500 shadow-sm' : 'border-outline-variant hover:border-primary'
                }`}>
                  <div className="flex justify-between items-start mb-md">
                    <div className="w-10 h-10 bg-surface-container rounded-lg flex items-center justify-center text-on-surface-variant">
                      {uploads[doc.id] ? <CheckCircle2 className="text-green-600" /> : <FileText size={20} />}
                    </div>
                    {uploads[doc.id] && (
                      <button onClick={() => removeFile(doc.id)} className="p-1.5 text-outline hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <h3 className="font-bold text-sm mb-1">{doc.name}</h3>
                  <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed mb-md h-12 overflow-hidden">
                    {doc.note}
                  </p>

                  {uploads[doc.id] ? (
                    <div className="relative group rounded-lg overflow-hidden border border-outline-variant aspect-[4/3] bg-surface">
                      {previews[doc.id]?.startsWith('data:image') ? (
                        <img src={previews[doc.id]} className="w-full h-full object-cover" alt="Preview" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                          <FileText size={32} className="text-primary" />
                          <span className="text-[10px] font-bold text-outline">PDF DOCUMENT</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button className="text-white flex items-center gap-2 text-xs font-bold bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30">
                          <Eye size={14} /> Preview
                        </button>
                      </div>
                      <div className="absolute top-2 left-2">
                        <Badge variant="success" className="shadow-lg">Uploaded</Badge>
                      </div>
                    </div>
                  ) : (
                    <div 
                      className={`relative w-full border-2 border-dashed rounded-xl transition-all ${
                        dragActive[doc.id] ? 'border-primary bg-primary/5' : 'border-outline-variant'
                      }`}
                      onDragEnter={(e) => handleDrag(doc.id, e)}
                      onDragLeave={(e) => handleDrag(doc.id, e)}
                      onDragOver={(e) => handleDrag(doc.id, e)}
                      onDrop={(e) => handleDrop(doc.id, e)}
                    >
                      <div className="p-4 flex flex-col items-center justify-center text-center">
                        <UploadCloud className={`mb-2 ${dragActive[doc.id] ? 'text-primary' : 'text-outline'}`} size={32} />
                        <p className="text-[10px] font-bold text-on-surface-variant mb-4">
                          Drag and Drop here or
                        </p>
                        
                        <div className="flex gap-2 w-full">
                          <label className="flex-1">
                            <div className="py-2 px-1 bg-surface border border-outline-variant rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-white hover:border-primary transition-all">
                              <FileUp className="text-primary mb-1" size={16} />
                              <span className="text-[9px] font-bold">Choose</span>
                            </div>
                            <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleFileChange(doc.id, e)} />
                          </label>

                          <button 
                            className="flex-1"
                            onClick={() => setCameraActiveId(doc.id)}
                          >
                            <div className="py-2 px-1 bg-surface border border-outline-variant rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-white hover:border-primary transition-all">
                              <Camera className="text-primary mb-1" size={16} />
                              <span className="text-[9px] font-bold">Capture</span>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submission Panel */}
          <aside className="space-y-lg">
            <div className="sticky top-24">
              <div className="bg-white p-xl rounded-2xl border border-outline-variant shadow-high space-y-xl">
                <div>
                  <h3 className="text-lg font-bold mb-md">Submission Summary</h3>
                  <div className="space-y-sm">
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant font-medium">Required</span>
                      <span className="font-bold">{documents.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant font-medium">Uploaded</span>
                      <span className="font-bold">{Object.keys(uploads).length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant font-medium">Remaining</span>
                      <span className="font-bold text-primary">{documents.length - Object.keys(uploads).length}</span>
                    </div>
                  </div>
                </div>

                <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${(Object.keys(uploads).length / documents.length) * 100}%` }}
                  />
                </div>

                {!allUploaded && (
                  <div className="p-md bg-amber-50 rounded-xl flex gap-3">
                    <AlertCircle className="text-amber-600 shrink-0 mt-0.5" size={18} />
                    <p className="text-[11px] text-amber-900 font-medium leading-relaxed">
                      The Submit button will remain disabled until all 12 documents are successfully uploaded.
                    </p>
                  </div>
                )}

                <Button variant="primary" className="w-full h-12 font-bold" disabled={!allUploaded} onClick={() => navigate('/student')}>
                  Submit Documents
                </Button>
              </div>

              <div className="mt-lg p-lg bg-surface border border-outline-variant rounded-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <ImageIcon size={16} className="text-primary" />
                </div>
                <div className="text-[10px] text-on-surface-variant font-medium">
                  Files are automatically scanned for malware and encrypted at rest.
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Camera Modal */}
      {cameraActiveId !== null && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col">
          <div className="p-lg flex justify-between items-center text-white bg-black/50 backdrop-blur-md absolute top-0 w-full z-10">
            <div className="flex items-center gap-3">
              <Camera className="text-primary" size={24} />
              <div>
                <h3 className="font-bold">Capture Document</h3>
                <p className="text-[10px] text-white/70">{documents.find(d => d.id === cameraActiveId)?.name}</p>
              </div>
            </div>
            <button 
              onClick={() => setCameraActiveId(null)}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 relative flex items-center justify-center bg-black overflow-hidden">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            {/* Guide Overlay */}
            <div className="absolute inset-0 border-[40px] border-black/40 pointer-events-none flex items-center justify-center">
              <div className="w-full h-full border-2 border-white/30 border-dashed rounded-lg relative">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />
              </div>
            </div>
          </div>

          <div className="p-xl bg-black/80 backdrop-blur-xl flex justify-center items-center gap-12 absolute bottom-0 w-full">
            <button 
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
              onClick={() => { stopCamera(); startCamera(); }}
            >
              <RotateCcw size={20} />
            </button>
            
            <button 
              onClick={capturePhoto}
              className="w-20 h-20 rounded-full border-4 border-white p-1 hover:scale-105 transition-transform"
            >
              <div className="w-full h-full rounded-full bg-white active:scale-95 transition-transform" />
            </button>

            <div className="w-12 h-12" /> {/* Spacer */}
          </div>
          
          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}
    </div>
  );
};
