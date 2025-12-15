import React, { useState, useRef } from 'react';
import { IconUpload, IconCamera, IconSpinner, IconCheck, IconClose, IconPlus, IconTrash, IconCalendar, IconRupee } from './Icons';
import { analyzeBillImage } from '../services/geminiService';
import { BillData, CATEGORIES, BillItem } from '../types';

interface BillUploaderProps {
  onBillAnalyzed: (bill: Omit<BillData, 'id' | 'createdAt'>) => void;
  onClose: () => void;
}

const COMMON_CURRENCIES = ['INR', 'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CNY', 'CHF'];

const BillUploader: React.FC<BillUploaderProps> = ({ onBillAnalyzed, onClose }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editingBill, setEditingBill] = useState<Omit<BillData, 'id' | 'createdAt'> | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
        setError("File is too large. Max 5MB.");
        return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreview(result);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!preview) return;

    setIsProcessing(true);
    setError(null);

    try {
      const base64Data = preview.split(',')[1]; // Remove data URL prefix
      const billData = await analyzeBillImage(base64Data);
      setEditingBill(billData);
    } catch (err: any) {
      setError(err.message || "Failed to analyze image");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSave = () => {
    if (editingBill && preview) {
      onBillAnalyzed({
        ...editingBill,
        imageUrl: preview
      });
    }
  };

  const updateField = (field: keyof Omit<BillData, 'id' | 'createdAt'>, value: any) => {
    if (!editingBill) return;
    setEditingBill({ ...editingBill, [field]: value });
  };

  const updateItem = (index: number, field: keyof BillItem, value: any) => {
    if (!editingBill) return;
    const newItems = [...editingBill.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setEditingBill({ ...editingBill, items: newItems });
  };

  const deleteItem = (index: number) => {
    if (!editingBill) return;
    const newItems = editingBill.items.filter((_, i) => i !== index);
    setEditingBill({ ...editingBill, items: newItems });
  };

  const addItem = () => {
    if (!editingBill) return;
    setEditingBill({
      ...editingBill,
      items: [...editingBill.items, { name: 'New Item', quantity: 1, price: 0 }]
    });
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Render the Edit Form if analysis is complete
  if (editingBill) {
    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
        <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in slide-in-from-bottom-5 duration-300">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Review & Edit</h2>
              <p className="text-xs text-slate-500">Confirm details before saving</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
              <IconClose className="w-5 h-5 text-slate-500" />
            </button>
          </div>

          <div className="p-6 flex-1 overflow-y-auto space-y-6 bg-white">
            {/* Main Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Vendor</label>
                <input
                  type="text"
                  value={editingBill.vendor}
                  onChange={(e) => updateField('vendor', e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-slate-900 placeholder-slate-400"
                />
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date</label>
                <div className="relative">
                  <input
                    type="date"
                    value={editingBill.date}
                    onChange={(e) => updateField('date', e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-slate-900"
                  />
                  <IconCalendar className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                </div>
              </div>

              <div className="col-span-1 md:col-span-2 grid grid-cols-3 gap-3">
                 <div className="col-span-1">
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Currency</label>
                    <input 
                      list="currency-list"
                      type="text"
                      value={editingBill.currency}
                      onChange={(e) => updateField('currency', e.target.value.toUpperCase())}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-slate-900 uppercase"
                      placeholder="INR"
                    />
                    <datalist id="currency-list">
                      {COMMON_CURRENCIES.map(c => <option key={c} value={c} />)}
                    </datalist>
                 </div>
                 <div className="col-span-2">
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Total Amount</label>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.01"
                        value={editingBill.totalAmount}
                        onChange={(e) => updateField('totalAmount', parseFloat(e.target.value) || 0)}
                        className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-slate-900"
                      />
                      <IconRupee className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                    </div>
                 </div>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Category</label>
                <select
                  value={editingBill.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-slate-900"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Items Section */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-slate-500 uppercase">Items</label>
                <button 
                  onClick={addItem}
                  className="text-emerald-600 text-xs font-medium hover:underline flex items-center gap-1"
                >
                  <IconPlus className="w-3 h-3" /> Add Item
                </button>
              </div>
              <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                {editingBill.items.length === 0 && <p className="text-sm text-slate-400 italic text-center py-2">No items listed.</p>}
                {editingBill.items.map((item, index) => (
                  <div key={index} className="flex gap-2 items-start group">
                    <input
                      type="text"
                      placeholder="Item name"
                      value={item.name}
                      onChange={(e) => updateItem(index, 'name', e.target.value)}
                      className="flex-1 min-w-0 px-2 py-1.5 bg-white border border-slate-200 rounded-md text-sm focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                    />
                    <input
                      type="number"
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
                      className="w-14 px-2 py-1.5 bg-white border border-slate-200 rounded-md text-sm focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800 text-center"
                    />
                     <input
                      type="number"
                      step="0.01"
                      placeholder="Price"
                      value={item.price}
                      onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value) || 0)}
                      className="w-20 px-2 py-1.5 bg-white border border-slate-200 rounded-md text-sm focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800"
                    />
                    <button 
                      onClick={() => deleteItem(index)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                    >
                      <IconTrash className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Notes / Summary</label>
              <textarea
                value={editingBill.summary}
                onChange={(e) => updateField('summary', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm text-slate-900 resize-none"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-slate-100 flex gap-3 bg-slate-50">
             <button
              onClick={() => setEditingBill(null)}
              className="flex-1 py-2.5 rounded-xl font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-2.5 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2"
            >
              <IconCheck className="w-4 h-4" />
              Confirm Bill
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Initial Upload/Analyze View
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800">Scan Receipt</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
            <IconClose className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          {!preview ? (
            <div 
              onClick={triggerFileInput}
              className="border-2 border-dashed border-slate-200 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
            >
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-white">
                <IconCamera className="w-8 h-8 text-slate-400 group-hover:text-emerald-600" />
              </div>
              <p className="text-slate-600 font-medium text-center">Tap to upload a receipt</p>
              <p className="text-slate-400 text-sm mt-2 text-center">Supports JPG, PNG</p>
            </div>
          ) : (
            <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 group">
               {/* Image Preview */}
              <img src={preview} alt="Receipt Preview" className="w-full h-64 object-contain opacity-90 group-hover:opacity-60 transition-opacity" />
              
              <button 
                onClick={() => setPreview(null)}
                className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white backdrop-blur-sm"
              >
                <IconClose className="w-4 h-4" />
              </button>
            </div>
          )}

          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />

          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg">
              {error}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={handleAnalyze}
            disabled={!preview || isProcessing}
            className={`w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all ${
              !preview || isProcessing ? 'bg-slate-300 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200'
            }`}
          >
            {isProcessing ? (
              <>
                <IconSpinner className="w-5 h-5" />
                <span>Analyzing with Gemini...</span>
              </>
            ) : (
              <>
                <IconCheck className="w-5 h-5" />
                <span>Analyze Receipt</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillUploader;