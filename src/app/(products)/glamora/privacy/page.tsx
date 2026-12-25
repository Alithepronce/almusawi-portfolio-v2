'use client';

import { Legal } from '@/components/products/ui';

export default function GlamoraPrivacyPage() {
  return <Legal doc={{
    ar: {
      product: 'جلامورا', title: 'سياسة الخصوصية وحماية البيانات', updated: 'منظومة مشروع زمام · تاريخ التحديث: أغسطس 2026',
      sections: [
        { body: <p>نحن في <strong>تطبيق جلامورا (Glamora POS)</strong> نلتزم بأعلى معايير الحماية والسرية التامة لبيانات محلك ومبيعاتك وقواعد بيانات الموظفين والمخزون.</p> },
        { h: '1. جمع البيانات واستخدامها', body: <p>تطبيق Glamora لا يقوم ببيع أو مشاركة أي من بيانات محلك، المبيعات، الفواتير، أو الرواتب مع أي طرف ثالث على الإطلاق. تُحفظ البيانات محلياً على جهازك وتتزامن سحابياً وبشكل مشفر حصرياً بين أجهزة محلك الخاصة عبر خوادم Supabase Realtime.</p> },
        { h: '2. الأمان والحماية الحيوية (Face ID / PIN)', body: <p>تُستخدم بصمة الوجه (Apple Face ID) أو رمز PIN للتحقق المحلي من هوية المدير وصاحب المحل فقط داخل الجهاز، ولا يتم حفظ البيانات البيومترية خارج أجهزة أبل الرسمية.</p> },
        { h: '3. صلاحيات الكاميرا والمعرض', body: <p>تُطلب صلاحية الكاميرا حصرياً لمسح باركود المنتجات ورمز الـ QR الخاص باقتران أجهزة الموظفين، بينما تُطلب صلاحية الصور فقط عند اختيار شعار المحل.</p> },
      ],
      links: [['جلامورا', '/glamora/'], ['شروط الاستخدام', '/glamora/terms/'], ['الدعم', '/glamora/support/']],
    },
    en: {
      product: 'Glamora', title: 'Privacy and data protection', updated: 'Zmam project · Updated August 2026',
      sections: [
        { body: <p>At <strong>Glamora POS</strong> we are committed to the highest standards of protection and full confidentiality for your shop’s data, your sales, and your staff and stock databases.</p> },
        { h: '1. Collecting and using data', body: <p>Glamora does not sell or share any of your shop’s data, sales, invoices or salaries with any third party at all. Data is stored locally on your device and syncs through the cloud, encrypted, only between your own shop’s devices, over Supabase Realtime servers.</p> },
        { h: '2. Security and biometric protection (Face ID / PIN)', body: <p>Apple Face ID or a PIN is used only to verify the manager and shop owner locally on the device, and biometric data is not stored outside official Apple devices.</p> },
        { h: '3. Camera and photo permissions', body: <p>Camera access is requested only to scan product barcodes and the QR code that pairs staff devices. Photo access is requested only when you choose the shop’s logo.</p> },
      ],
      links: [['Glamora', '/glamora/'], ['Terms of use', '/glamora/terms/'], ['Support', '/glamora/support/']],
    },
  }} />;
}
