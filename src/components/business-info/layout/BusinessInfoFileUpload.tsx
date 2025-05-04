
import React, { useRef } from 'react';

interface BusinessInfoFileUploadProps {
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const BusinessInfoFileUpload: React.FC<BusinessInfoFileUploadProps> = ({
  onFileChange
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // تنفيذ استيراد الملف
  const handleImportWrapper = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // معالجة حدث تغير الملف
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onFileChange(event);
    
    // إعادة تعيين قيمة حقل الإدخال للسماح باختيار نفس الملف مرة أخرى
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      {/* حقل إدخال الملف المخفي لوظيفة الاستيراد */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".json"
        className="hidden"
        aria-label="استيراد ملف"
      />

      {/* إرجاع الدالة التي تفتح مربع حوار اختيار الملف */}
      <button 
        type="button"
        className="hidden"
        onClick={handleImportWrapper}
        data-testid="import-trigger"
      >
        استيراد
      </button>
    </>
  );
};

export const useFileUpload = () => {
  let triggerRef = useRef<HTMLButtonElement | null>(null);
  
  const setTriggerRef = (ref: HTMLButtonElement | null) => {
    triggerRef = { current: ref };
  };
  
  const triggerFileUpload = () => {
    if (triggerRef.current) {
      triggerRef.current.click();
    }
  };
  
  return {
    setTriggerRef,
    triggerFileUpload
  };
};
