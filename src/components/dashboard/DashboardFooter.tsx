import React from "react";
import { Link } from "react-router-dom";
export const DashboardFooter: React.FC = () => {
  return <footer className="py-4 border-t border-gray-200 mt-auto">
      <div className="container flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <img alt="شعار كواسر" className="h-8 w-auto object-contain" src="/lovable-uploads/738e6939-deda-4eca-bc3b-5463243a7639.png" />
          <span className="text-sm text-gray-600">
            تم التطوير بواسطة كواسر للتسويق الرقمي وتحسين الأداء – جميع الحقوق محفوظة
          </span>
        </div>
        
        <div className="flex gap-6 text-sm">
          <Link to="/about" className="text-gray-600 hover:text-gray-900">حول الأداة</Link>
          <Link to="/contact" className="text-gray-600 hover:text-gray-900">اتصل بنا</Link>
        </div>
      </div>
    </footer>;
};