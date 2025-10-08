
"use client";

import { useState } from 'react';
import Papa from 'papaparse';
import ControlPanel from '@/components/ControlPanel';
import FileDropzone from '@/components/FileDropzone';
import { useToast } from "@/hooks/use-toast"

export type ChartType = 'bar' | 'line' | 'pie';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [xAxis, setXAxis] = useState<string>('');
  const [yAxis, setYAxis] = useState<string[]>([]);
  const [chartType, setChartType] = useState<ChartType>('bar');
  const { toast } = useToast();

  const handleFileUpload = (uploadedFile: File) => {
    if (uploadedFile.type !== 'text/csv') {
      toast({
        variant: "destructive",
        title: "Arquivo Inválido",
        description: "Por favor, carregue apenas arquivos .csv.",
      })
      return;
    }

    Papa.parse(uploadedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const fileColumns = results.meta.fields as string[];
        setData(results.data);
        setColumns(fileColumns);
        setFile(uploadedFile);
        if (fileColumns.length > 0) {
          setXAxis(fileColumns[0]);
        }
        if (fileColumns.length > 1) {
          setYAxis([fileColumns[1]]);
        } else if (fileColumns.length > 0) {
          setYAxis([fileColumns[0]]);
        }
      },
      error: (error) => {
        toast({
          variant: "destructive",
          title: "Erro ao processar arquivo",
          description: error.message,
        })
      }
    });
  };
  
  const handleReset = () => {
    setFile(null);
    setData([]);
    setColumns([]);
    setXAxis('');
    setYAxis([]);
  }

  const handleYAxisChange = (column: string) => {
    setYAxis(prev => 
      prev.includes(column) 
        ? prev.filter(c => c !== column) 
        : [...prev, column]
    );
  };

  if (!file) {
    return <FileDropzone onFileUpload={handleFileUpload} />;
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <ControlPanel
        fileName={file.name}
        onReset={handleReset}
        columns={columns}
        xAxis={xAxis}
        setXAxis={setXAxis}
        yAxis={yAxis}
        onYAxisChange={handleYAxisChange}
        chartType={chartType}
        setChartType={setChartType}
      />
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
