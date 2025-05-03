
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast.success("تم إرسال رسالتك بنجاح، وسنقوم بالرد عليك قريبًا");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div dir="rtl" className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">اتصل بنا</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>أرسل لنا رسالة</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">الاسم</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      required 
                      value={formData.name} 
                      onChange={handleChange} 
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      required 
                      value={formData.email} 
                      onChange={handleChange}
                      placeholder="أدخل بريدك الإلكتروني" 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="subject">الموضوع</Label>
                  <Input 
                    id="subject" 
                    name="subject" 
                    required 
                    value={formData.subject} 
                    onChange={handleChange}
                    placeholder="موضوع الرسالة" 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">الرسالة</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    required 
                    rows={6} 
                    value={formData.message} 
                    onChange={handleChange}
                    placeholder="اكتب رسالتك هنا..." 
                  />
                </div>
                
                <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                  {isSubmitting ? (
                    "جاري الإرسال..."
                  ) : (
                    <>
                      <Send className="ml-2 h-4 w-4" /> إرسال الرسالة
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle>معلومات التواصل</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col space-y-4">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 ml-2 flex-shrink-0" />
                  <div>
                    <p className="font-medium">البريد الإلكتروني:</p>
                    <a href="mailto:hossam@kawaser.net" className="text-blue-600 hover:underline">
                      hossam@kawaser.net
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 ml-2 flex-shrink-0" />
                  <div>
                    <p className="font-medium">العنوان:</p>
                    <p>القاهرة، مصر</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t">
                <div className="flex justify-center mb-4">
                  <img 
                    src="/lovable-uploads/kawaser-logo.jpg" 
                    alt="شعار شركة كواسر" 
                    className="h-16 object-contain"
                  />
                </div>
                <p className="text-center text-sm text-gray-500">
                  كواسر للتسويق الرقمي وتحسين الأداء
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
