
import type { FC } from 'react';
import { BarChart3, LineChart, PieChart, FileX } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { ChartType } from '@/app/page';

interface ControlPanelProps {
  fileName: string;
  onReset: () => void;
  columns: string[];
  xAxis: string;
  setXAxis: (value: string) => void;
  yAxis: string[];
  onYAxisChange: (value: string) => void;
  chartType: ChartType;
  setChartType: (value: ChartType) => void;
}

const ControlPanel: FC<ControlPanelProps> = ({
  fileName,
  onReset,
  columns,
  xAxis,
  setXAxis,
  yAxis,
  onYAxisChange,
  chartType,
  setChartType
}) => {
  return (
    <aside className="w-96 min-w-96 p-6 bg-card border-r border-border h-screen overflow-y-auto flex flex-col">
      <div className="flex-1 space-y-8">
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-headline font-semibold">Arquivo Carregado</h3>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onReset}>
                    <FileX className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Carregar outro arquivo</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <p className="text-sm text-muted-foreground bg-secondary px-3 py-2 rounded-md truncate">
            {fileName}
          </p>
        </div>
        <Separator />
        
        <div className="space-y-6">
          <h3 className="text-lg font-headline font-semibold">Passo 1: Selecione as Colunas</h3>
          <div className="space-y-4">
            <Label className="font-medium text-foreground">Para o Eixo X (Categorias)</Label>
            <RadioGroup value={xAxis} onValueChange={setXAxis} className="space-y-2">
              {columns.map(col => (
                <div key={`x-${col}`} className="flex items-center space-x-3">
                  <RadioGroupItem value={col} id={`x-${col}`} />
                  <Label htmlFor={`x-${col}`} className="font-normal cursor-pointer">{col}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <div className="space-y-4">
            <Label className="font-medium text-foreground">Para o Eixo Y (Valores)</Label>
            <div className="space-y-2">
              {columns.map(col => (
                <div key={`y-${col}`} className="flex items-center space-x-3">
                  <Checkbox 
                    id={`y-${col}`} 
                    checked={yAxis.includes(col)}
                    onCheckedChange={() => onYAxisChange(col)}
                  />
                  <Label htmlFor={`y-${col}`} className="font-normal cursor-pointer">{col}</Label>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Separator />
        
        <div className="space-y-4">
          <h3 className="text-lg font-headline font-semibold">Passo 2: Escolha o Gráfico</h3>
          <div className="grid grid-cols-3 gap-2">
            <Button 
              variant="outline" 
              className="flex flex-col h-24 items-center justify-center gap-2 p-2 text-center"
              data-active={chartType === 'bar'}
              onClick={() => setChartType('bar')}
            >
              <BarChart3 className="w-8 h-8" />
              <span className="text-xs">Barras</span>
            </Button>
            <Button 
              variant="outline" 
              className="flex flex-col h-24 items-center justify-center gap-2 p-2 text-center"
              data-active={chartType === 'line'}
              onClick={() => setChartType('line')}
            >
              <LineChart className="w-8 h-8" />
              <span className="text-xs">Linhas</span>
            </Button>
            <Button 
              variant="outline" 
              className="flex flex-col h-24 items-center justify-center gap-2 p-2 text-center"
              data-active={chartType === 'pie'}
              onClick={() => setChartType('pie')}
            >
              <PieChart className="w-8 h-8" />
              <span className="text-xs">Pizza</span>
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ControlPanel;
