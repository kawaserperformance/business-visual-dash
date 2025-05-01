
import React from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartBar, ChartPie, Calculator, HelpCircle } from "lucide-react";

export default function HowToUse() {
  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            دليل استخدام منصة تحليل الأعمال
          </h2>
          <p className="text-muted-foreground">
            تعرف على كيفية استخدام أدوات التحليل المختلفة في المنصة لتحسين أداء عملك
          </p>
        </div>

        <Tabs defaultValue="budget">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="budget" className="flex gap-2 items-center">
              <Calculator className="h-4 w-4" />
              <span>أداة تخطيط الميزانية</span>
            </TabsTrigger>
            <TabsTrigger value="break-even" className="flex gap-2 items-center">
              <ChartBar className="h-4 w-4" />
              <span>نقطة التعادل</span>
            </TabsTrigger>
            <TabsTrigger value="costs" className="flex gap-2 items-center">
              <ChartPie className="h-4 w-4" />
              <span>تحليل التكاليف</span>
            </TabsTrigger>
            <TabsTrigger value="terms" className="flex gap-2 items-center">
              <HelpCircle className="h-4 w-4" />
              <span>المصطلحات</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="budget" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>أداة تخطيط وتوزيع الميزانية الإعلانية</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">كيفية استخدام الأداة</h3>
                  <p>
                    أداة تخطيط الميزانية تساعدك على توزيع ميزانيتك الإعلانية بشكل فعال على مختلف المنصات 
                    ومراحل المسار التسويقي. اتبع الخطوات التالية للحصول على أفضل النتائج:
                  </p>
                </div>

                <div className="rounded-lg border p-4 space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">1. تحديد الميزانية الإجمالية</h4>
                    <p className="text-muted-foreground">
                      ابدأ بتحديد ميزانيتك الإعلانية الإجمالية. يمكنك استخدام شريط التمرير لزيادة أو تقليل الميزانية 
                      ومشاهدة التأثير مباشرة على التوزيع والنتائج المتوقعة.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">2. اختيار المنصات المناسبة</h4>
                    <p className="text-muted-foreground">
                      انتقل إلى علامة التبويب "توزيع المنصات" واختر المنصات التي ترغب في الإعلان عليها 
                      (فيسبوك، جوجل، تيك توك، إلخ). خصص نسبة من الميزانية لكل منصة، مع مراعاة أن يكون المجموع 100%.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">3. توزيع الميزانية على مراحل المسار التسويقي</h4>
                    <p className="text-muted-foreground">
                      لكل منصة، قم بتوزيع الميزانية على مراحل المسار التسويقي الثلاث:
                    </p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>
                        <span className="font-medium">مرحلة الوعي (TOFU)</span> - استهداف جمهور جديد للتعريف بعلامتك التجارية
                      </li>
                      <li>
                        <span className="font-medium">مرحلة الاهتمام (MOFU)</span> - استهداف الجمهور المهتم لتقديم المزيد من المعلومات
                      </li>
                      <li>
                        <span className="font-medium">مرحلة التحويل (BOFU)</span> - استهداف الجمهور الجاهز للشراء لتحفيزه على اتخاذ إجراء
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">4. تحليل النتائج وتحسين التوزيع</h4>
                    <p className="text-muted-foreground">
                      استخدم علامة التبويب "الرسوم البيانية" و "التوصيات" لتحليل توزيع الميزانية والحصول على توصيات 
                      لتحسين استراتيجيتك التسويقية. يمكنك تعديل التوزيع بناءً على التوصيات وحفظ سيناريوهات مختلفة للمقارنة.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">5. حفظ السيناريوهات ومقارنتها</h4>
                    <p className="text-muted-foreground">
                      قم بإنشاء وحفظ سيناريوهات مختلفة لتوزيع الميزانية باستخدام زر "حفظ الخطة". 
                      يمكنك العودة إلى هذه السيناريوهات في أي وقت للمقارنة واختيار الأفضل لعملك.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>مثال عملي لتوزيع ميزانية إعلانية</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p>
                    لنفترض أن لديك شركة تقدم خدمات تقنية وترغب في تخصيص ميزانية إعلانية قدرها 300,000 ريال.
                    إليك مثال لكيفية توزيع هذه الميزانية بشكل فعال:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card>
                      <CardHeader className="py-3">
                        <CardTitle className="text-base">جوجل (35%)</CardTitle>
                      </CardHeader>
                      <CardContent className="py-2">
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          <li>مرحلة الوعي: 30% - 31,500 ريال</li>
                          <li>مرحلة الاهتمام: 40% - 42,000 ريال</li>
                          <li>مرحلة التحويل: 30% - 31,500 ريال</li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="py-3">
                        <CardTitle className="text-base">لينكد إن (30%)</CardTitle>
                      </CardHeader>
                      <CardContent className="py-2">
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          <li>مرحلة الوعي: 25% - 22,500 ريال</li>
                          <li>مرحلة الاهتمام: 35% - 31,500 ريال</li>
                          <li>مرحلة التحويل: 40% - 36,000 ريال</li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="py-3">
                        <CardTitle className="text-base">فيسبوك (25%)</CardTitle>
                      </CardHeader>
                      <CardContent className="py-2">
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          <li>مرحلة الوعي: 45% - 33,750 ريال</li>
                          <li>مرحلة الاهتمام: 35% - 26,250 ريال</li>
                          <li>مرحلة التحويل: 20% - 15,000 ريال</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="break-even" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>أداة حساب نقطة التعادل</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">ما هي نقطة التعادل؟</h3>
                  <p>
                    نقطة التعادل هي النقطة التي تتساوى عندها الإيرادات مع التكاليف، أي أن المشروع لا يحقق ربحًا أو خسارة.
                    معرفة نقطة التعادل تساعدك على فهم الحد الأدنى من المبيعات المطلوبة لتغطية التكاليف.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-medium">كيفية استخدام الأداة</h3>
                  <ol className="list-decimal list-inside space-y-2">
                    <li>أدخل التكاليف الثابتة الشهرية (الإيجار، الرواتب، إلخ)</li>
                    <li>أدخل تكلفة إنتاج الوحدة المتغيرة</li>
                    <li>أدخل سعر بيع الوحدة</li>
                    <li>ستقوم الأداة تلقائيًا بحساب نقطة التعادل بالوحدات والمبالغ</li>
                    <li>استخدم الرسم البياني لرؤية العلاقة بين التكاليف والإيرادات ونقطة التعادل</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="costs" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>أداة تحليل التكاليف</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">كيفية استخدام أداة تحليل التكاليف</h3>
                  <p>
                    تساعدك هذه الأداة على تحليل هيكل التكاليف في مشروعك وفهم توزيعها بين التكاليف الثابتة والمتغيرة.
                    اتبع الخطوات التالية لاستخدام الأداة:
                  </p>
                </div>

                <div className="space-y-2">
                  <ol className="list-decimal list-inside space-y-2">
                    <li>أدخل تفاصيل التكاليف الثابتة (إيجار، رواتب، تأمين، إلخ)</li>
                    <li>أدخل تفاصيل التكاليف المتغيرة (مواد خام، تكاليف إنتاج، شحن، إلخ)</li>
                    <li>استعرض الرسوم البيانية التي توضح توزيع التكاليف</li>
                    <li>استفد من التوصيات لتحسين هيكل التكاليف وزيادة الربحية</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="terms" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>مسرد المصطلحات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">مصطلحات المسار التسويقي</h3>
                    <div className="space-y-3">
                      <div className="border-b pb-2">
                        <h4 className="font-medium">TOFU (Top of Funnel) - مرحلة الوعي</h4>
                        <p className="text-muted-foreground">
                          أعلى قمع المبيعات، حيث يكون الهدف زيادة الوعي بالعلامة التجارية وجذب جمهور جديد.
                          تركز إعلانات هذه المرحلة على الوصول إلى أكبر عدد ممكن من الجمهور المستهدف وتعريفهم بمنتجاتك أو خدماتك.
                        </p>
                      </div>
                      
                      <div className="border-b pb-2">
                        <h4 className="font-medium">MOFU (Middle of Funnel) - مرحلة الاهتمام</h4>
                        <p className="text-muted-foreground">
                          وسط قمع المبيعات، حيث يكون الهدف تنمية اهتمام الجمهور وتثقيفه حول منتجاتك أو خدماتك.
                          تركز إعلانات هذه المرحلة على تقديم محتوى قيم وإجابات على أسئلة الجمهور المهتم.
                        </p>
                      </div>
                      
                      <div className="border-b pb-2">
                        <h4 className="font-medium">BOFU (Bottom of Funnel) - مرحلة التحويل</h4>
                        <p className="text-muted-foreground">
                          أسفل قمع المبيعات، حيث يكون الهدف تحويل الجمهور المهتم إلى عملاء.
                          تركز إعلانات هذه المرحلة على العروض والحوافز وإزالة العوائق أمام الشراء.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-2">مصطلحات الإعلانات الرقمية</h3>
                    <div className="space-y-3">
                      <div className="border-b pb-2">
                        <h4 className="font-medium">CPM (Cost Per Mille) - تكلفة الألف ظهور</h4>
                        <p className="text-muted-foreground">
                          المبلغ الذي تدفعه مقابل 1000 ظهور لإعلانك. يستخدم عادة لقياس تكلفة حملات التوعية بالعلامة التجارية.
                        </p>
                      </div>
                      
                      <div className="border-b pb-2">
                        <h4 className="font-medium">CPC (Cost Per Click) - تكلفة النقرة</h4>
                        <p className="text-muted-foreground">
                          المبلغ الذي تدفعه مقابل كل نقرة على إعلانك. يستخدم عادة في حملات الاستهداف المباشر.
                        </p>
                      </div>
                      
                      <div className="border-b pb-2">
                        <h4 className="font-medium">CPA (Cost Per Action) - تكلفة الإجراء</h4>
                        <p className="text-muted-foreground">
                          المبلغ الذي تدفعه مقابل إجراء محدد يتخذه المستخدم (مثل التسجيل، الشراء، تحميل تطبيق).
                        </p>
                      </div>
                      
                      <div className="border-b pb-2">
                        <h4 className="font-medium">ROI (Return on Investment) - العائد على الاستثمار</h4>
                        <p className="text-muted-foreground">
                          نسبة الربح المحقق مقارنة بالمبلغ المستثمر في الإعلانات. يحسب عادة كنسبة مئوية.
                        </p>
                      </div>
                      
                      <div className="border-b pb-2">
                        <h4 className="font-medium">ROAS (Return on Ad Spend) - العائد على الإنفاق الإعلاني</h4>
                        <p className="text-muted-foreground">
                          نسبة الإيرادات المحققة مقارنة بالإنفاق الإعلاني. على سبيل المثال، ROAS بقيمة 4x يعني أنك حصلت على 4 ريال لكل ريال أنفقته على الإعلانات.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
