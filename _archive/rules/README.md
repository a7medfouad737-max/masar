# قواعد Firestore — أرشيف

**الملف الوحيد اللي بيتنشر دلوقتي هو `firestore.rules` في جذر الريبو.**

الملفات اللي هنا نسخ قديمة اتشالت من الجذر يوم ٣٠/١٢/٢٠٢٦ لأن كان فيها خطر:
`firestore.rules` القديم و`rules.txt` **مكانش فيهم قاعدة `board`** خالص، وآخرهم
`match /{document=**} { allow read, write: if false; }` — يعني لو حد نشر واحد
منهم بالغلط، البروفايل ولوحة المتصدرين بيقفوا فورًا.

- `firestore.rules.merged.old` — أول ملف فيه قاعدة `board` كاملة (بقى أساس الملف الحالي).
- `rules.txt.old` — نسخة جزئية قديمة من غير `board`.

للنشر: انسخ محتوى `firestore.rules` من الجذر وحطه في Firebase Console → Firestore → Rules → Publish.
مفيش نشر أوتوماتيك (مفيش GitHub Actions ولا firebase.json في الريبو).
