
import React, { useState } from "react";
import { InputForm } from "@/components/dashboard/InputForm";
import { BusinessParams } from "@/utils/calculationUtils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

interface CostsInputViewProps {
  businessParams: BusinessParams;
  onUpdateParams: (params: BusinessParams) => void;
}

export function CostsInputView({ businessParams, onUpdateParams }: CostsInputViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <div className="bg-primary/5 rounded-lg p-4 mb-6 border border-primary/30">
        <h3 className="font-medium text-custom-navy dark:text-primary mb-2">تعديل المعلومات المالية</h3>
        <p className="text-sm text-muted-foreground">
          قم بتعديل البيانات أدناه لمشاهدة تأثيرها على تحليل نقطة التعادل وحسابات الربحية. 
          التغييرات ستظهر مباشرة في الرسوم البيانية والتحليلات بعد الحفظ.
        </p>
      </div>

      <InputForm 
        businessParams={businessParams} 
        onUpdateParams={onUpdateParams}
      />
    </motion.div>
  );
}
