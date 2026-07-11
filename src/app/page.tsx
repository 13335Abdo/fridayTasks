import React from 'react';

export default function Page() {
  return (
    <div>
      <h1>مرحباً بكم في صفحة تعلم HTML</h1>
      <p>هذه الصفحة تحتوي على أهم العناصر الأساسية: العناوين، الفقرات، الجداول، النماذج، والقوائم.</p>

      <hr /> {/* فاصل بسيط */}


      <h2>نموذج تسجيل الدخول</h2>
      <form>
        <label>الاسم:</label>
        <br />
        <input className='border' type="text" name="name" placeholder="اكتب اسمك" />

        <br /><br />

        <label>البريد الإلكتروني:</label>
        <br />
        <input className='border' type="email" name="email" placeholder="example@gmail.com" />

        <br /><br />

        <label>كلمة المرور:</label>
        <br />
        <input className='border' type="password" name="password" placeholder="********" />

        <br /><br />

        <label>رقم الهاتف:</label>
        <br />
        <input className='border' type="tel" name="phone" placeholder="010xxxxxxxx" />

        <br /><br />

        <label>العمر:</label>
        <br />
        <input className='border' type="number" name="age" min="5" max="60" />

        <br /><br />

        <label>تاريخ الميلاد:</label>
        <br />
        <input className='border' type="date" name="birthdate" />

        <br /><br />

        <label>الموقع الإلكتروني:</label>
        <br />
        <input className='border' type="url" name="website" placeholder="https://example.com" />

        <br /><br />

        <label>الجنس:</label>
        <br />
        <input className='border' type="radio" name="gender" id="male" />
        <label htmlFor="male">ذكر</label>

        <input className='border' type="radio" name="gender" id="female" />
        <label htmlFor="female">أنثى</label>

        <br /><br />

        <label>الهوايات:</label>
        <br />
        <input className='border' type="checkbox" name="hobby" id="reading" />
        <label htmlFor="reading">القراءة</label>

        <input className='border' type="checkbox" name="hobby" id="sport" />
        <label htmlFor="sport">الرياضة</label>

        <input className='border' type="checkbox" name="hobby" id="coding" />
        <label htmlFor="coding">البرمجة</label>

        <br /><br />

        <label>اختر المستوى:</label>
        <br />
        <select name="level">
          <option>اختر المستوى</option>
          <option>مبتدئ</option>
          <option>متوسط</option>
          <option>متقدم</option>
        </select>

        <br /><br />

        <label>درجة الرضا (من 1 إلى 10):</label>
        <br />
        <input className='border' type="range" name="satisfaction" min="1" max="10" />

        <br /><br />

        <label>اختر لونك المفضل:</label>
        <br />
        <input className='border' type="color" name="favcolor" />

        <br /><br />

        <label>ارفع صورة:</label>
        <br />
        <input className='border' type="file" name="profile_pic" />

        <br /><br />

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

      <hr />

      <h2>صورة توضيحية</h2>
      <img
        src="https://th.bing.com/th/id/OSK.904f6763f7cb44f4aeb9cf33af6d1e7f?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
        alt="صورة توضيحية لـ HTML"
        width={300}
        height={200}
      />
    </div>
  );
}