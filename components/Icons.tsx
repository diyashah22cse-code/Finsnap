import React from 'react';
import { 
  Camera, 
  Home, 
  PieChart, 
  History, 
  Upload, 
  X, 
  Check, 
  Loader2, 
  DollarSign, 
  IndianRupee,
  Calendar, 
  TrendingUp, 
  Plus,
  Trash2
} from 'lucide-react';

export const IconCamera = ({ className }: { className?: string }) => <Camera className={className} />;
export const IconHome = ({ className }: { className?: string }) => <Home className={className} />;
export const IconChart = ({ className }: { className?: string }) => <PieChart className={className} />;
export const IconHistory = ({ className }: { className?: string }) => <History className={className} />;
export const IconUpload = ({ className }: { className?: string }) => <Upload className={className} />;
export const IconClose = ({ className }: { className?: string }) => <X className={className} />;
export const IconCheck = ({ className }: { className?: string }) => <Check className={className} />;
export const IconSpinner = ({ className }: { className?: string }) => <Loader2 className={`animate-spin ${className}`} />;
export const IconDollar = ({ className }: { className?: string }) => <DollarSign className={className} />;
export const IconRupee = ({ className }: { className?: string }) => <IndianRupee className={className} />;
export const IconCalendar = ({ className }: { className?: string }) => <Calendar className={className} />;
export const IconTrending = ({ className }: { className?: string }) => <TrendingUp className={className} />;
export const IconPlus = ({ className }: { className?: string }) => <Plus className={className} />;
export const IconTrash = ({ className }: { className?: string }) => <Trash2 className={className} />;