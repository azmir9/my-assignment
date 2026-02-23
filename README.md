<!-- 1 -->
1. Difference between getElementById, getElementsByClassName, querySelector and querySelectorAll
JavaScript এ DOM থেকে element ধরার জন্য আলাদা আলাদা method আছে।
getElementById()
এই method দিয়ে আমরা কোনো নির্দিষ্ট id দিয়ে element বের করি।
এটা সবসময় শুধু ১টা element return করে।
getElementsByClassName()
এইটা class name দিয়ে element খুঁজে।
একাধিক element return করতে পারে।
এটা HTMLCollection দেয়।
querySelector()
এইটা CSS selector দিয়ে কাজ করে।
যদি একাধিক element থাকে, তাহলে শুধু প্রথমটা return করে।
querySelectorAll()
এইটাও CSS selector দিয়ে কাজ করে।
কিন্তু এটা সব matching element return করে।
এটা NodeList return করে।
<!-- 2 -->
2. Creating and Inserting a New Element into the DOM
নতুন এলিমেন্ট যোগ করার প্রক্রিয়াটি মূলত দুটি ধাপে সম্পন্ন হয়:
তৈরি করা: document.createElement() ব্যবহার করে।
ইনসার্ট করা: appendChild() বা prepend() ব্যবহার করে প্যারেন্ট এলিমেন্টের ভেতরে ঢুকানো।
<!-- 3 -->
3. What is Event Bubbling?
Event Bubbling হলো এমন একটি প্রক্রিয়া যেখানে কোনো চাইল্ড এলিমেন্টে ইভেন্ট ঘটলে যেমন ক্লিক সেই ইভেন্টটি ক্রমান্বয়ে তার উপরের সকল প্যারেন্ট এলিমেন্টের দিকে প্রবাহিত হয়।
 যদি একটি <div>-এর ভেতরে একটি <button> থাকে এবং আপনি বাটনে ক্লিক করেন, তবে প্রথমে বাটনের ইভেন্ট লিসেনার ট্রিগার হবে
 <!-- 4 -->
4. What is Event Delegation?
Event Delegation হলো অনেকগুলো চাইল্ড এলিমেন্টে আলাদা করে ইভেন্ট লিসেনার না বসিয়ে, তাদের কমন Parent এলিমেন্টে একটি মাত্র লিসেনার বসানো
মেমোরি সাশ্রয়: হাজার হাজার এলিমেন্টের জন্য আলাদা লিসেনার না বানিয়ে মাত্র একটি লিসেনার দিয়ে কাজ চালানো যায়। 
<!-- 5 -->
5. preventDefault() এবং stopPropagation() এর পার্থক্য
এগুলো ইভেন্ট কন্ট্রোল করার জন্য ব্যবহার করি।
preventDefault এটা ব্রাউজারের কোনো স্বাভাবিক কাজ থামিয়ে দেয়। যেমন: লিংকে ক্লিক করলে অন্য পেজে যাওয়া আটকানো, বা ফর্ম সাবমিট করলে পেজ রিলোড হওয়া বন্ধ করা।
stopPropagation এটা ইভেন্ট বাবলিং থামিয়ে দেয়। মানে চাইল্ডে ক্লিক করলে সেই খবর যেন আর প্যারেন্টের কাছে না যায়, সেটা নিশ্চিত করে।
এই উত্তরগুলো কি আপনার জন্য ঠিক আছে, নাকি কোনো পয়েন্ট আরও সহজ করে বুঝিয়ে দেব?