"use client";

import { useCallback } from 'react';
import type { FC } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from './ui/button';

interface FileDropzoneProps {
  onFileUpload: (file: File) => void;
}

const FileDropzone: FC<FileDropzoneProps> = ({ onFileUpload }) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileUpload(acceptedFiles[0]);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
    },
    maxFiles: 1,
  });

  return (
    <main className="flex items-center justify-center min-h-screen bg-background p-4 sm:p-8">
        <Card className="w-full max-w-2xl shadow-xl rounded-xl">
            <CardContent className="p-6">
                <div
                    {...getRootProps()}
                    className={`flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                    isDragActive ? 'border-primary bg-accent/20' : 'border-border hover:border-primary hover:bg-accent/10'
                    }`}
                >
                    <input {...getInputProps()} />
                    <div className="bg-secondary p-4 rounded-full mb-4">
                        <UploadCloud className="w-10 h-10 text-primary" />
                    </div>
                    <h1 className="text-2xl font-headline font-semibold text-foreground mb-2 text-center">
                        Zanvexis Chart Builder
                    </h1>
                    <p className="text-muted-foreground mb-6 text-center">
                        Arraste e solte seu arquivo .csv aqui ou clique para selecionar
                    </p>
                    <Button variant="default" size="lg" type="button" className="font-semibold">
                        Procurar Arquivo
                    </Button>
                    <p className="text-xs text-muted-foreground mt-4">Apenas arquivos .csv são suportados</p>
                </div>
            </CardContent>
        </Card>
    </main>
  );
};

export default FileDropzone;
