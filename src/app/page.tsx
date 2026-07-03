import React from 'react';

export default function Page() {
  return (
    <div>
      <h1>مرحباً بكم في صفحة تعلم HTML</h1>
      <p>هذه الصفحة تحتوي على أهم العناصر الأساسية: العناوين، الفقرات، الجداول، النماذج، والقوائم.</p>

      <hr /> {/* فاصل بسيط */}

      <h2>جدول بيانات الطلاب</h2>
      <table style={{ border: '1px solid black', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid black', padding: '8px' }}>الاسم</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>العمر</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>المدينة</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: '1px solid black', padding: '8px' }}>أحمد</td>
            <td style={{ border: '1px solid black', padding: '8px' }}>15</td>
            <td style={{ border: '1px solid black', padding: '8px' }}>القاهرة</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid black', padding: '8px' }}>سارة</td>
            <td style={{ border: '1px solid black', padding: '8px' }}>14</td>
            <td style={{ border: '1px solid black', padding: '8px' }}>الإسكندرية</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid black', padding: '8px' }}>محمد</td>
            <td style={{ border: '1px solid black', padding: '8px' }}>16</td>
            <td style={{ border: '1px solid black', padding: '8px' }}>الجيزة</td>
          </tr>
        </tbody>
      </table>

      <hr />

      <h2>نموذج تسجيل الدخول</h2>
      <form>
        <label>
          الاسم:
          <input className='border' type="text" name="name" />
        </label>
        <br />
        <label>
          البريد الإلكتروني:
          <input className='border' type="email" name="email" />
        </label>
         <br />
        <label>
          البريد الإلكتروني:
          <input className='border' type="password" name="password" />
        </label>
        <br />
        <button className='border' type="submit">إرسال</button>
        <button className='border' type="reset">حذف جميع الحقول</button>
      </form>

      <hr />

      <h2>قائمة الدروس المتاحة</h2>
      <ul>
        <li>مقدمة في HTML</li>
        <li>العناوين والفقرات</li>
        <li>الجداول والنماذج</li>
        <li>الصور والروابط</li>
      </ul>

      <h2>صورة توضيحية</h2>
      <img 
        src="data:image/webp;base64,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" 
        alt="صورة توضيحية لـ HTML" 
      />
    </div>
  );
}
