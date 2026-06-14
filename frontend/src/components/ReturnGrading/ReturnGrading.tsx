import React, { useState } from "react";
import { Shield } from "lucide-react";
import { GradingForm } from "./GradingForm";
import { GradingResult } from "./GradingResult";
import { GradeItemInput, GradeItemResult } from "../../types/grading";
import { gradingApiService } from "../../services/grading-api";
import { LocaleListing } from "../../types";

interface ReturnGradingProps {
  onAddListingToLocale: (listing: LocaleListing) => void;
  onBack?: () => void;
}

export const ReturnGrading: React.FC<ReturnGradingProps> = ({ onAddListingToLocale, onBack }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GradeItemResult | null>(null);
  const [formData, setFormData] = useState<GradeItemInput | null>(null);

  const handleSubmit = async (input: GradeItemInput) => {
    setIsLoading(true);
    setFormData(input);
    try {
      const response = await gradingApiService.gradeReturnedItem(input);
      setResult(response);
    } catch (e) {
      console.error("Inspection error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setResult(null);
    setFormData(null);
  };

  return (
    <div className="bg-[#EAEDED] min-h-screen text-[#0F1111] antialiased select-text pb-28">
      {/* Authentic Header */}
      <header className="bg-[#131921] text-white select-none">
        <div className="max-w-[1440px] mx-auto px-4 py-2.5 flex items-center justify-between">
          <button 
            onClick={() => onBack?.()} 
            className="flex items-center gap-1.5 cursor-pointer leading-none focus:outline-none"
          >
            <span style={{ fontFamily: "Arial, sans-serif", fontSize: "20px", fontWeight: "700", letterSpacing: "-0.5px" }}>
              amazon
            </span>
            <span className="text-[#FF9900] text-xs font-black uppercase tracking-wider bg-[#232F3E]/40 border border-[#37475A] px-2.5 py-1 rounded-md mt-1 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-[#FF9900]" />
              <span>Returns Hub</span>
            </span>
          </button>
          <div className="text-xs font-bold text-gray-300">
            Inspector: <span className="text-white">Amazon Bedrock Nova Grader</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-[1200px] mx-auto px-4 py-6 space-y-4">
        
        {/* Title Block */}
        <div className="bg-white border border-[#D5D9D9] p-4 rounded-md shadow-sm">
          <h1 className="text-xl font-black text-gray-950 flex items-center gap-2">
            Returned Item Visual Intake & Grading Portal
          </h1>
          <p className="text-xs font-semibold text-[#007185] mt-1">
            Visual QA auditing, fraud detection check, and intelligent reverse-logistics circular routing
          </p>
        </div>

        {/* Form or Result View */}
        {!result ? (
          <GradingForm onSubmit={handleSubmit} isLoading={isLoading} />
        ) : (
          formData && (
            <GradingResult
              result={result}
              input={formData}
              onBack={handleBack}
              onListOnLocale={onAddListingToLocale}
            />
          )
        )}

      </main>
    </div>
  );
};
export default ReturnGrading;
