"use client";

import { useState } from 'react';
import ControlPanel from '@/components/ControlPanel';
import FileDropzone from '@/components/FileDropzone';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
  };
  
  const handleReset = () => {
    setFile(null);
  }

  if (!file) {
    return <FileDropzone onFileUpload={handleFileUpload} />;
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <ControlPanel fileName={file.name} onReset={handleReset} />
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="w-full h-full border-2 border-dashed border-border rounded-xl flex items-center justify-center bg-card">
          <div className="text-center">
            <h2 className="text-2xl font-headline font-semibold text-foreground">Seu gráfico aparecerá aqui</h2>
            <p className="text-muted-foreground mt-2">
              Use o painel à esquerda para configurar os dados e o tipo de gráfico.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
