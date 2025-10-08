
"use client";

import { useState } from 'react';
import Papa from 'papaparse';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, XAxis, YAxis, Tooltip, Legend, CartesianGrid, Cell } from 'recharts';
import ControlPanel from '@/components/ControlPanel';
import FileDropzone from '@/components/FileDropzone';
import { useToast } from "@/hooks/use-toast"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileWarning } from 'lucide-react';

export type ChartType = 'bar' | 'line' | 'pie';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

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
      dynamicTyping: true,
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
        toast({
            title: "Arquivo carregado com sucesso!",
            description: `${uploadedFile.name} foi processado.`,
        });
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
    if (chartType === 'pie') {
        // For Pie chart, allow only one Y-axis selection
        setYAxis([column]);
    } else {
        setYAxis(prev => 
          prev.includes(column) 
            ? prev.filter(c => c !== column) 
            : [...prev, column]
        );
    }
  };

  const renderChart = () => {
    if (data.length === 0 || !xAxis || yAxis.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <FileWarning className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold text-foreground">Nenhum dado para exibir</h3>
                <p className="text-muted-foreground mt-2">
                    Verifique se você selecionou as colunas dos eixos X e Y.
                </p>
            </div>
        );
    }
    
    const chartConfig = yAxis.reduce((acc, col, index) => {
        acc[col] = {
            label: col,
            color: COLORS[index % COLORS.length]
        };
        return acc;
    }, {} as any);

    switch (chartType) {
      case 'bar':
        return (
            <ChartContainer config={chartConfig} className="w-full h-full">
                <BarChart data={data} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey={xAxis} tickLine={false} tickMargin={10} axisLine={false} />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    {yAxis.map((col, index) => (
                        <Bar key={col} dataKey={col} fill={COLORS[index % COLORS.length]} radius={4} />
                    ))}
                </BarChart>
            </ChartContainer>
        );
      case 'line':
        return (
            <ChartContainer config={chartConfig} className="w-full h-full">
                <LineChart data={data} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey={xAxis} tickLine={false} tickMargin={10} axisLine={false} />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    {yAxis.map((col, index) => (
                        <Line key={col} type="monotone" dataKey={col} stroke={COLORS[index % COLORS.length]} strokeWidth={2} dot={false} />
                    ))}
                </LineChart>
            </ChartContainer>
        );
      case 'pie':
        const pieData = data.map(item => ({ name: item[xAxis], value: item[yAxis[0]] }));
        return (
          <ChartContainer config={{}} className="w-full h-full">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={'80%'} label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        );
      default:
        return null;
    }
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
      <main className="flex-1 flex flex-col p-8 overflow-hidden">
        <Card className="w-full h-full flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    Visualização do Gráfico
                    <Badge variant="secondary">{chartType.charAt(0).toUpperCase() + chartType.slice(1)}</Badge>
                </CardTitle>
                <CardDescription>
                    Seu gráfico gerado a partir de <span className="font-semibold text-primary">{file.name}</span>.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-6">
                {renderChart()}
            </CardContent>
        </Card>
      </main>
    </div>
  );
}

    