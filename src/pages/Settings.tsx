
import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Tables } from "@/integrations/supabase/types";
import { ExternalLink, Mail } from "lucide-react";
import { Link } from "react-router-dom";

type Profile = Tables<'profiles'>;

export default function Settings() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    full_name: '',
    company_name: '',
    business_type: ''
  });

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user?.id)
        .single();

      if (error) throw error;
      
      if (data) {
        setProfile(data);
        setFormData({
          username: data.username || '',
          full_name: data.full_name || '',
          company_name: data.company_name || '',
          business_type: data.business_type || ''
        });
      }
    } catch (error: any) {
      console.error('Error fetching profile:', error.message);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    setLoading(true);
    
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          username: formData.username || null,
          full_name: formData.full_name || null,
          company_name: formData.company_name || null,
          business_type: formData.business_type || null,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (error) throw error;
      
      toast.success('تم تحديث المعلومات بنجاح');
      fetchProfile(); // Refresh the profile data
    } catch (error: any) {
      toast.error(error.message || 'حدث خطأ أثناء تحديث المعلومات');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">الإعدادات</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>إعدادات الحساب</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">البريد الإلكتروني</Label>
                  <Input id="email" value={user?.email || ''} disabled />
                  <p className="text-sm text-muted-foreground">لا يمكن تغيير البريد الإلكتروني</p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="username">اسم المستخدم</Label>
                  <Input 
                    id="username" 
                    name="username" 
                    placeholder="أدخل اسم المستخدم" 
                    value={formData.username} 
                    onChange={handleChange} 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="full_name">الاسم الكامل</Label>
                  <Input 
                    id="full_name" 
                    name="full_name" 
                    placeholder="أدخل الاسم الكامل" 
                    value={formData.full_name} 
                    onChange={handleChange} 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="company_name">اسم الشركة</Label>
                  <Input 
                    id="company_name" 
                    name="company_name" 
                    placeholder="أدخل اسم الشركة" 
                    value={formData.company_name} 
                    onChange={handleChange} 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="business_type">نوع العمل</Label>
                  <Input 
                    id="business_type" 
                    name="business_type" 
                    placeholder="أدخل نوع العمل" 
                    value={formData.business_type} 
                    onChange={handleChange} 
                  />
                </div>
                
                <Button type="submit" disabled={loading}>
                  {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>حول المطور</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-center mb-4">
                <img 
                  src="/lovable-uploads/kawaser-logo.jpg" 
                  alt="شعار شركة كواسر" 
                  className="h-16 object-contain"
                />
              </div>
              
              <p className="text-center font-medium">كواسر للتسويق الرقمي وتحسين الأداء</p>
              
              <p className="text-sm text-gray-600">
                تم تطوير هذه الأداة بواسطة شركة كواسر، وهي شركة متخصصة في التسويق الرقمي وتحسين الأداء الإعلاني.
              </p>
              
              <div className="flex items-center mt-4">
                <Mail className="h-4 w-4 ml-2" />
                <a href="mailto:hossam@kawaser.net" className="text-blue-600 hover:underline text-sm">
                  hossam@kawaser.net
                </a>
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button asChild className="w-full" variant="outline" size="sm">
                  <Link to="/about">
                    معلومات أكثر عن كواسر
                  </Link>
                </Button>
                
                <Button asChild className="w-full" variant="outline" size="sm">
                  <a href="https://kawaser.net" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="ml-1 h-4 w-4" /> زيارة الموقع
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
