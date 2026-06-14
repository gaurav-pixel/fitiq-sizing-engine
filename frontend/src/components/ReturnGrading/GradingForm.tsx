import React, { useState } from "react";
import { Camera, RefreshCw, Upload } from "lucide-react";
import { GradeItemInput } from "../../types/grading";

interface GradingFormProps {
  onSubmit: (input: GradeItemInput) => void;
  isLoading: boolean;
}

export const GradingForm: React.FC<GradingFormProps> = ({ onSubmit, isLoading }) => {
  const [productName, setProductName] = useState("Adidas Men's Ultraboost Light");
  const [brand, setBrand] = useState("Adidas");
  const [category, setCategory] = useState("Shoes");
  const [subCategory, setSubCategory] = useState("Running Shoes");
  const [expectedColor, setExpectedColor] = useState("Core Navy / Cloud White");
  const [reason, setReason] = useState("Size too small — narrow toe box");
  const [subReason, setSubReason] = useState("Too tight around toes");
  const [customerNotes, setCustomerNotes] = useState("Need to size up by 1 full size. Recommending Adidas UK 10 instead of UK 9.");
  const [price, setPrice] = useState(16999);
  const [size, setSize] = useState("UK 9");
  
  const [imageBase64, setImageBase64] = useState<string>("");
  const [dragActive, setDragActive] = useState(false);

  // Preset scenarios to make testing super fast and interactive for hackathon judges
  const applyPreset = (presetType: "pristine" | "cosmetic" | "fraud") => {
    if (presetType === "pristine") {
      setProductName("Adidas Men's Ultraboost Light");
      setBrand("Adidas");
      setCategory("Shoes");
      setSubCategory("Running Shoes");
      setExpectedColor("Core Navy / Cloud White");
      setSize("UK 9");
      setReason("Item does not fit — too narrow");
      setSubReason("Size mismatch");
      setCustomerNotes("Fit was slightly narrow, returning to exchange for UK 10.");
      setPrice(16999);
      // Preloaded sneaker URL or blank placeholder
      setImageBase64("");
    } else if (presetType === "cosmetic") {
      setProductName("Nike Air Max 270 Running Shoes");
      setBrand("Nike");
      setCategory("Shoes");
      setSubCategory("Running Shoes");
      setExpectedColor("Triple Black");
      setSize("UK 9");
      setReason("Cosmetic wear — item has minor scuff");
      setSubReason("Slightly damaged during delivery");
      setCustomerNotes("Out of the box, there was a small scratch on the right outer sole of the heel.");
      setPrice(10995);
      setImageBase64("");
    } else if (presetType === "fraud") {
      setProductName("Sony WH-1000XM4 Wireless Headphones");
      setBrand("Sony");
      setCategory("Electronics");
      setSubCategory("Headphones");
      setExpectedColor("Midnight Black");
      setSize("One Size");
      setReason("Received wrong item / fake");
      setSubReason("Fraudulent product received");
      setCustomerNotes("Open box and found a generic plastic copy with no Sony branding logo.");
      setPrice(29990);
      setImageBase64("");
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      convertToBase64(file);
    }
  };

  const convertToBase64 = (file: File) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImageBase64(reader.result as string);
    };
    reader.onerror = (error) => {
      console.error("Error converting image to base64:", error);
    };
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      convertToBase64(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    
    // If no image uploaded, we inject a generic default placeholder image for the API
    const defaultPlaceholder = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
    const base64Url = imageBase64 || defaultPlaceholder;
    const cleanBase64 = base64Url.replace(/^data:image\/\w+;base64,/, "");
    
    let format = "jpeg";
    if (base64Url.startsWith("data:image/png")) format = "png";
    else if (base64Url.startsWith("data:image/webp")) format = "webp";
    else if (base64Url.startsWith("data:image/gif")) format = "gif";

    onSubmit({
      imageBase64: cleanBase64,
      imageFormat: format,
      product_name: productName,
      category,
      sub_category: subCategory,
      expected_color: expectedColor,
      reason,
      sub_reason: subReason || undefined,
      customer_notes: customerNotes || undefined,
      price,
      size,
      brand,
      imageUrl: base64Url
    });
  };

  return (
    <div className="bg-white border border-[#D5D9D9] p-6 rounded-md shadow-sm space-y-6">
      
      {/* Scenario Presets Quick-Links */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-md border border-[#D5D9D9] space-y-3 select-none">
        <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
          <RefreshCw className="w-3.5 h-3.5 text-gray-500" />
          <span>Select Test Scenario Preset</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => applyPreset("pristine")}
            className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded text-xs font-extrabold transition-all"
          >
            Pristine Size Exchange
          </button>
          <button
            type="button"
            onClick={() => applyPreset("cosmetic")}
            className="px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded text-xs font-extrabold transition-all"
          >
            Scuffed Upper (Cashback Offer)
          </button>
          <button
            type="button"
            onClick={() => applyPreset("fraud")}
            className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-800 border border-red-200 rounded text-xs font-extrabold transition-all"
          >
            Incorrect Product (Fraud Warn)
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Row 1: Item Identity */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Product Title</label>
            <input
              type="text"
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full border border-[#D5D9D9] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900]"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Brand Name</label>
            <input
              type="text"
              required
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full border border-[#D5D9D9] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900]"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Product Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-[#D5D9D9] bg-white rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900] cursor-pointer"
            >
              <option value="Shoes">Shoes</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Appliances">Appliances</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>
        </div>

        {/* Row 2: Variations & Cost */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Sub-Category</label>
            <input
              type="text"
              required
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              className="w-full border border-[#D5D9D9] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900]"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Expected Colorway</label>
            <input
              type="text"
              required
              value={expectedColor}
              onChange={(e) => setExpectedColor(e.target.value)}
              className="w-full border border-[#D5D9D9] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900]"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Size Option</label>
            <input
              type="text"
              required
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full border border-[#D5D9D9] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900]"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Original Price (₹)</label>
            <input
              type="number"
              required
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full border border-[#D5D9D9] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900]"
            />
          </div>
        </div>

        {/* Row 3: Return Reason */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Return Reason Code</label>
            <input
              type="text"
              required
              placeholder="e.g. Size too small or scuff on sole"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border border-[#D5D9D9] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900]"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Sub-Reason Detail</label>
            <input
              type="text"
              value={subReason}
              onChange={(e) => setSubReason(e.target.value)}
              className="w-full border border-[#D5D9D9] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900]"
            />
          </div>
        </div>

        {/* Customer Notes */}
        <div>
          <label className="text-xs font-bold text-gray-700 block mb-1">Customer Comments / Notes</label>
          <textarea
            value={customerNotes}
            rows={2}
            onChange={(e) => setCustomerNotes(e.target.value)}
            className="w-full border border-[#D5D9D9] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#FF9900] resize-y"
          />
        </div>

        {/* Image Uploader */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-700 block">Product Visual Evidence (Photo)</label>
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center transition-all cursor-pointer select-none ${
              dragActive ? "border-[#FF9900] bg-orange-50/50" : "border-[#D5D9D9] bg-gray-50/50 hover:bg-gray-50"
            }`}
            onClick={() => document.getElementById("file-upload")?.click()}
          >
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
            {imageBase64 ? (
              <div className="flex flex-col items-center space-y-2 relative" onClick={(e) => e.stopPropagation()}>
                <img
                  src={imageBase64}
                  alt="Uploaded evidence"
                  className="max-h-[140px] rounded object-contain border border-[#D5D9D9] bg-white p-1"
                />
                <button
                  type="button"
                  onClick={() => setImageBase64("")}
                  className="text-xs text-red-600 font-bold hover:underline"
                >
                  Clear Photo
                </button>
              </div>
            ) : (
              <div className="text-center space-y-2 pointer-events-none">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-200 mx-auto text-gray-400">
                  <Upload className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-gray-700">
                  Drag and drop item image here, or <span className="text-[#007185] hover:underline">browse</span>
                </div>
                <div className="text-[10px] text-gray-500 font-semibold uppercase">
                  PNG, JPEG, WEBP or GIF (automatically converted to Base64)
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 text-sm font-bold text-[#111111] bg-gradient-to-b from-[#F7CA00] to-[#E2B400] hover:from-[#F5C200] hover:to-[#D4A500] border border-[#A88734] rounded shadow-sm focus:outline-none flex items-center justify-center gap-2 transition-all ${
              isLoading ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? (
              <>
                <Camera className="w-4 h-4 animate-spin" />
                <span>AI Vision Scanning Product...</span>
              </>
            ) : (
              <>
                <Camera className="w-4 h-4" />
                <span>Submit to AI Grading Engine</span>
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};
export default GradingForm;
