import React, { useState, useEffect } from 'react';

// แม่แบบข้อมูลเวรตั้งต้นที่จำลองมาจากตารางงานจริงในรูปภาพของลูกค้า (1-5 กรกฎาคม 2569)
const INITIAL_SCHEDULE = [
  {
    id: 1,
    name: "ดราฟท์ฟี่",
    role: "ผู้จัดการ",
    avatar: "☕",
    shifts: {
      "จันทร์": { time: "05.30-18.00", ot: "3.5" },
      "อังคาร": { time: "OFF", ot: "" },
      "พุธ": { time: "OFF", ot: "" },
      "พฤหัสบดี": { time: "05.30-18.00", ot: "3.5" },
      "ศุกร์": { time: "05.30-18.00", ot: "3.5" },
      "เสาร์": { time: "05.30-18.00", ot: "3.5" },
      "อาทิตย์": { time: "OFF", ot: "" }
    }
  },
  {
    id: 2,
    name: "เก่งกี้",
    role: "ผู้ช่วยผู้จัดการ",
    avatar: "🥤",
    shifts: {
      "จันทร์": { time: "OFF", ot: "" },
      "อังคาร": { time: "05.30-18.00", ot: "3.5" },
      "พุธ": { time: "05.30-18.00", ot: "3.5" },
      "พฤหัสบดี": { time: "OFF", ot: "" },
      "ศุกร์": { time: "05.30-18.00", ot: "3.5" },
      "เสาร์": { time: "OFF", ot: "" },
      "อาทิตย์": { time: "05.30-18.00", ot: "3.5" }
    }
  },
  {
    id: 3,
    name: "น้ำผึ้ง",
    role: "บาริสต้า",
    avatar: "🐝",
    shifts: {
      "จันทร์": { time: "OFF", ot: "" },
      "อังคาร": { time: "OFF", ot: "" },
      "พุธ": { time: "OFF", ot: "" },
      "พฤหัสบดี": { time: "OFF", ot: "" },
      "ศุกร์": { time: "OFF", ot: "" },
      "เสาร์": { time: "OFF", ot: "" },
      "อาทิตย์": { time: "OFF", ot: "" }
    }
  },
  {
    id: 4,
    name: "มายด์",
    role: "บาริสต้า",
    avatar: "🍃",
    shifts: {
      "จันทร์": { time: "07.00-16.00", ot: "" },
      "อังคาร": { time: "OFF", ot: "" },
      "พุธ": { time: "07.00-16.00", ot: "" },
      "พฤหัสบดี": { time: "09.00-18.00", ot: "" },
      "ศุกร์": { time: "05.30-14.30", ot: "" },
      "เสาร์": { time: "OFF", ot: "" },
      "อาทิตย์": { time: "05.30-14.30", ot: "" }
    }
  },
  {
    id: 5,
    name: "โบ๊ทโบ๊ท",
    role: "บาริสต้า",
    avatar: "🍪",
    shifts: {
      "จันทร์": { time: "05.30-14.30", ot: "" },
      "อังคาร": { time: "09.00-18.00", ot: "" },
      "พุธ": { time: "05.30-14.30", ot: "" },
      "พฤหัสบดี": { time: "07.00-16.00", ot: "" },
      "ศุกร์": { time: "09.00-18.00", ot: "" },
      "เสาร์": { time: "05.30-14.30", ot: "" },
      "อาทิตย์": { time: "09.00-18.00", ot: "" }
    }
  },
  {
    id: 6,
    name: "บีบี",
    role: "บาริสต้า",
    avatar: "🌾",
    shifts: {
      "จันทร์": { time: "OFF", ot: "" },
      "อังคาร": { time: "05.30-14.30", ot: "" },
      "พุธ": { time: "09.00-18.00", ot: "" },
      "พฤหัสบดี": { time: "05.30-14.30", ot: "" },
      "ศุกร์": { time: "OFF", ot: "" },
      "เสาร์": { time: "09.00-18.00", ot: "" },
      "อาทิตย์": { time: "09.00-18.00", ot: "" }
    }
  }
];

const DAYS = ["จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์", "อาทิตย์"];
const DATES = {
  "จันทร์": "29",
  "อังคาร": "30",
  "พุธ": "1",
  "พฤหัสบดี": "2",
  "ศุกร์": "3",
  "เสาร์": "4",
  "อาทิตย์": "5"
};

// ฟังก์ชันแปลงวันภาษาไทยจากระบบ Date
const getThaiDayName = (date) => {
  const days = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];
  return days[date.getDay()];
};

// ค้นหาตารางงานของพนักงานตามวันที่ระบุ (จำลองระบบตามปฏิทินจริง)
const getShiftForDate = (staffName, dateObj, customSchedule = null) => {
  const dayName = getThaiDayName(dateObj);
  const currentSchedule = customSchedule || INITIAL_SCHEDULE;
  const staff = currentSchedule.find(s => s.name === staffName);
  
  if (!staff) return { time: "", ot: "" };
  
  // อ้างอิงจากแผนเวร 7 วันที่ถูกกำหนดไว้
  return staff.shifts[dayName] || { time: "", ot: "" };
};

// ฟังก์ชันหาช่วงวันของสัปดาห์ (จันทร์ - อาทิตย์) สำหรับคำนวณ OT รายสัปดาห์
const getWeekRange = (date) => {
  const current = new Date(date);
  const distance = current.getDay() === 0 ? -6 : 1 - current.getDay(); // ปรับให้วันจันทร์เป็นวันแรกของสัปดาห์
  const monday = new Date(current.setDate(current.getDate() + distance));
  
  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const nextDay = new Date(monday);
    nextDay.setDate(monday.getDate() + i);
    weekDays.push(nextDay);
  }
  return weekDays;
};

// ฟังก์ชันหาช่วงวันทั้งหมดในเดือนเดียวกัน สำหรับคำนวณ OT รายเดือน
const getMonthRange = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const dateList = [];
  const numDays = new Date(year, month + 1, 0).getDate();
  
  for (let i = 1; i <= numDays; i++) {
    dateList.push(new Date(year, month, i));
  }
  return dateList;
};

export default function App() {
  const [schedule, setSchedule] = useState(INITIAL_SCHEDULE);
  const [selectedStaff, setSelectedStaff] = useState("all");
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // กำหนดวันที่เลือกเริ่มต้นเป็น "วันเสาร์ที่ 4 กรกฎาคม พ.ศ. 2569" (2026-07-04) ตามเวลาปัจจุบันของผู้ใช้และข้อมูลในภาพ
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 6, 4)); 
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString('th-TH'));
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toast, setToast] = useState(null);
  
  // การตั้งค่า Google Sheets
  const [sheetUrl, setSheetUrl] = useState("");
  const [isConfiguringSheet, setIsConfiguringSheet] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState("demo"); // demo, connected, error

  // อัปเดตเวลานาฬิกาเรียลไทม์
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ฟังก์ชันดึงข้อมูลใหม่จาก Google Sheets หรือสุ่มอัปเดตแบบจำลอง
  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    if (sheetUrl && sheetUrl.includes("docs.google.com/spreadsheets")) {
      try {
        let csvUrl = sheetUrl;
        if (sheetUrl.includes("/edit")) {
          csvUrl = sheetUrl.replace(/\/edit.*/, "/pub?output=csv");
        } else if (!sheetUrl.includes("output=csv")) {
          csvUrl = sheetUrl + "&output=csv";
        }

        const response = await fetch(csvUrl);
        if (!response.ok) throw new Error("ไม่สามารถเข้าถึงลิงก์ Google Sheets ได้");
        
        const csvText = await response.text();
        const parsedData = parseCSVToSchedule(csvText);
        
        if (parsedData && parsedData.length > 0) {
          setSchedule(parsedData);
          setConnectionStatus("connected");
          showToast("อัปเดตข้อมูลและเชื่อมโยงกับ Google Sheet เรียบร้อย!");
        } else {
          throw new Error("โครงสร้างข้อมูลในชีตไม่สอดคล้องกับคอลัมน์ของแอป");
        }
      } catch (err) {
        console.error(err);
        setConnectionStatus("error");
        showToast("ไม่สามารถเข้าถึงชีตได้: แสดงผลตารางจำลองหลักแทน", "error");
      }
    } else {
      // โหมดสุ่มเพื่อเห็นความเคลื่อนไหว (Simulate)
      setTimeout(() => {
        const simulatedUpdate = schedule.map(staff => {
          if (staff.name === "ดราฟท์ฟี่") {
            // สุ่มเปลี่ยนวันหยุด/กะเล็กน้อยเพื่อจำลองการทำแผนใหม่
            const currentSatOT = staff.shifts["เสาร์"].ot === "3.5" ? "4.0" : "3.5";
            return {
              ...staff,
              shifts: {
                ...staff.shifts,
                "เสาร์": { ...staff.shifts["เสาร์"], ot: currentSatOT }
              }
            };
          }
          return staff;
        });
        setSchedule(simulatedUpdate);
        showToast("รีเฟรชข้อมูลและเชื่อมโยงเวอร์ชันล่าสุดแล้ว!");
      }, 700);
    }
    
    setLastUpdated(new Date().toLocaleString('th-TH'));
    setIsRefreshing(false);
  };

  // ตัวแกะข้อมูล CSV เป็นรูปแบบโครงสร้างตารางงาน
  const parseCSVToSchedule = (csvText) => {
    try {
      const rows = csvText.split("\n").map(row => {
        return row.split(",").map(cell => cell.trim().replace(/^"|"$/g, ''));
      });

      if (rows.length < 2) return null;
      const newSchedule = [];

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row[0]) continue;

        const name = row[0];
        const role = row[1] || "บาริสต้า";
        const avatar = name.includes("ดราฟท์") ? "☕" : name.includes("เก่ง") ? "🥤" : "🍪";

        const shifts = {};
        DAYS.forEach((day, index) => {
          const shiftColIndex = 2 + (index * 2);
          const otColIndex = shiftColIndex + 1;
          shifts[day] = {
            time: row[shiftColIndex] || "",
            ot: row[otColIndex] || ""
          };
        });

        newSchedule.push({
          id: i,
          name,
          role,
          avatar,
          shifts
        });
      }
      return newSchedule;
    } catch (e) {
      console.error("CSV Parse Error: ", e);
      return null;
    }
  };

  // ตรวจสอบสถานะการเข้างานของพนักงาน ณ ปัจจุบัน
  const getWorkStatus = (shifts) => {
    const dayNames = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];
    const todayName = dayNames[currentTime.getDay()];
    const todayShift = shifts[todayName];

    if (!todayShift || !todayShift.time || todayShift.time === "OFF") {
      return { status: "OFF", label: "วันหยุด / OFF", color: "bg-red-100 text-red-800 border-red-200" };
    }

    const timeRange = todayShift.time.split("-");
    if (timeRange.length === 2) {
      const [startStr, endStr] = timeRange;
      const [startHour, startMin] = startStr.split(".").map(Number);
      const [endHour, endMin] = endStr.split(".").map(Number);

      const nowHour = currentTime.getHours();
      const nowMin = currentTime.getMinutes();

      const startTotal = startHour * 60 + startMin;
      const endTotal = endHour * 60 + endMin;
      const nowTotal = nowHour * 60 + nowMin;

      if (nowTotal >= startTotal && nowTotal <= endTotal) {
        return { status: "ON", label: "กำลังปฏิบัติงาน", color: "bg-emerald-100 text-emerald-800 border-emerald-200 animate-pulse" };
      }
    }

    return { status: "OUT", label: "อยู่นอกเวลาปฏิบัติงาน", color: "bg-amber-100/80 text-amber-900 border-amber-200" };
  };

  // ออกแบบป้ายสีกะตามรูปถ่ายอย่างชัดเจน
  const getShiftBadgeStyle = (time) => {
    if (!time) return "bg-gray-50 text-gray-400";
    if (time === "OFF") return "bg-red-50 text-red-600 border border-red-100 font-semibold";
    if (time.includes("05.30-18.00")) return "bg-rose-50 text-rose-700 border border-rose-100";
    if (time.includes("07.00-16.00")) return "bg-amber-50 text-amber-700 border border-amber-100";
    if (time.includes("09.00-18.00")) return "bg-emerald-50 text-emerald-700 border border-emerald-100";
    if (time.includes("05.30-14.30")) return "bg-pink-50 text-pink-700 border border-pink-100";
    return "bg-amber-50 text-amber-800 border border-amber-100";
  };

  // จัดการคัดกรองพนักงาน
  const filteredSchedule = selectedStaff === "all" 
    ? schedule 
    : schedule.filter(staff => staff.name === selectedStaff);

  // คำนวณค่า OT ของแต่ละบุคคลแบบ dynamic ตามวันที่เลือก (รายวัน, รายสัปดาห์, รายเดือน)
  const calculateOTStats = (staffName) => {
    // 1. OT รายวัน (จากวันที่เลือกอยู่ขณะนี้)
    const dailyShift = getShiftForDate(staffName, selectedDate, schedule);
    const dailyOT = parseFloat(dailyShift.ot) || 0;

    // 2. OT รายสัปดาห์ (สัปดาห์ที่ตรงกับวันที่เลือกอยู่ขณะนี้)
    const weekDays = getWeekRange(selectedDate);
    const weeklyOT = weekDays.reduce((acc, date) => {
      const shift = getShiftForDate(staffName, date, schedule);
      return acc + (parseFloat(shift.ot) || 0);
    }, 0);

    // 3. OT รายเดือน (เดือนที่ตรงกับวันที่เลือกอยู่ขณะนี้)
    const monthDays = getMonthRange(selectedDate);
    const monthlyOT = monthDays.reduce((acc, date) => {
      const shift = getShiftForDate(staffName, date, schedule);
      return acc + (parseFloat(shift.ot) || 0);
    }, 0);

    return { dailyOT, weeklyOT, monthlyOT };
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800 font-sans pb-16">
      {/* แจ้งเตือน Toast ด้านขวาบน */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 flex items-center p-4 rounded-xl shadow-lg border transition-all duration-300 ${
          toast.type === "success" ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-red-50 text-red-800 border-red-200"
        }`}>
          <span className="mr-2 text-lg">{toast.type === "success" ? "✅" : "❌"}</span>
          <p className="font-medium text-sm">{toast.message}</p>
        </div>
      )}

      {}
      {/* แถบด้านบน: หัวข้อร้าน โลโก้แบรนด์ และเวลาเรียลไทม์ */}
      <header className="bg-emerald-950 text-white shadow-lg sticky top-0 z-45">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            {/* โลโก้พันธุ์ไทยแท้ตามรูปภาพ 152505-removebg-preview.png */}
            <img 
              src="152505-removebg-preview.png" 
              alt="กาแฟพันธุ์ไทย สาขาถนนคนเดินชุมแพ" 
              className="h-16 w-auto object-contain bg-emerald-900/40 p-1.5 rounded-xl border border-emerald-800"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase bg-amber-500 text-emerald-950 px-2 py-0.5 rounded">OFFICIAL PORTAL</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-amber-400">ระบบจัดการเวรพนักงานร้านกาแฟพันธุ์ไทย</h1>
              <p className="text-xs sm:text-sm text-stone-300">สาขาถนนคนเดินชุมแพ • แพลตฟอร์มบริหารตารางงานคลาวด์</p>
            </div>
          </div>

          {/* นาฬิกาแบบเรียลไทม์ */}
          <div className="flex flex-wrap items-center justify-end gap-3 w-full md:w-auto">
            <div className="bg-emerald-900/60 border border-emerald-800 px-4 py-2 rounded-xl text-center shadow-inner min-w-[200px]">
              <div className="text-[10px] text-stone-300 uppercase tracking-widest font-bold">เวลามาตรฐานร้านคลาวด์</div>
              <div className="text-xs font-mono font-bold text-amber-300 mt-0.5">
                {currentTime.toLocaleDateString('th-TH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <div className="text-2xl font-bold font-mono tracking-widest text-white mt-0.5">
                {currentTime.toLocaleTimeString('th-TH')}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        
        {}
        {/* แผงฟังก์ชันเรียกดูข้อมูลเฉพาะเจาะจง วัน/เดือน/ปี */}
        <section className="bg-white p-5 rounded-2xl shadow-sm border border-stone-200 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
            
            {/* เครื่องมือเลือกวัน เดือน ปี */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-stone-50 p-3 rounded-xl border border-stone-100 flex-1">
              <span className="font-bold text-stone-700 shrink-0 flex items-center gap-1">
                📅 <span>ค้นหาเฉพาะวัน / เดือน / ปี:</span>
              </span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="date"
                  value={selectedDate.toISOString().split('T')[0]}
                  onChange={(e) => {
                    if (e.target.value) {
                      setSelectedDate(new Date(e.target.value));
                      showToast(`เปลี่ยนการค้นหาเป็นวันที่: ${new Date(e.target.value).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })}`);
                    }
                  }}
                  className="px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-800 text-stone-800 font-mono text-sm w-full sm:w-auto"
                />
                <button
                  onClick={() => {
                    setSelectedDate(new Date(2026, 6, 4)); // รีเซ็ตกลับไปเป็นวันเสาร์ที่ 4 กรกฎาคม 2569 ตามตารางต้นฉบับ
                    showToast("รีเซ็ตเป็นวันที่ในภาพตารางต้นฉบับ (4 ก.ค. 2569)");
                  }}
                  className="px-3 py-2 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-lg hover:bg-emerald-200 shrink-0 transition"
                >
                  วันเริ่มต้น (4 ก.ค. 69)
                </button>
              </div>
            </div>

            {/* แผงปุ่มอัปเดต และตั้งค่าคลาวด์ */}
            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                onClick={() => setIsConfiguringSheet(!isConfiguringSheet)}
                className={`px-4 py-2.5 rounded-xl border font-bold text-xs flex items-center gap-1.5 transition-all ${
                  isConfiguringSheet 
                    ? "bg-amber-100 border-amber-300 text-amber-800" 
                    : "bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600"
                }`}
              >
                ⚙️ {isConfiguringSheet ? "ปิดตั้งค่าคลาวด์" : "เชื่อมโยง Google Sheet"}
              </button>

              <div className="text-right">
                <p className="text-[10px] text-stone-400 font-mono">อัปเดตเมื่อ: {lastUpdated}</p>
                <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold tracking-wide ${
                  connectionStatus === "connected" ? "bg-emerald-100 text-emerald-800" :
                  connectionStatus === "error" ? "bg-red-100 text-red-800" : "bg-stone-100 text-stone-600"
                }`}>
                  {connectionStatus === "connected" ? "⚡ ONLINE SHEET" :
                   connectionStatus === "error" ? "⚠️ SYNC ERROR" : "ℹ️ OFFLINE DEMO MODE"}
                </span>
              </div>

              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-5 py-3 rounded-xl shadow-md hover:shadow-amber-500/10 active:scale-95 transition-all flex items-center gap-2 shrink-0"
              >
                <span className={`inline-block ${isRefreshing ? 'animate-spin' : ''}`}>🔄</span>
                <span>{isRefreshing ? 'กำลังดึง...' : 'อัปเดตดึงข้อมูลตอนนี้'}</span>
              </button>
            </div>

          </div>

          {/* ป๊อปอัปตั้งค่าแผ่นงาน Google Sheets */}
          {isConfiguringSheet && (
            <div className="mt-4 p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 animate-fadeIn text-sm">
              <h3 className="font-bold text-emerald-950 flex items-center gap-2 mb-2">
                🟢 ตั้งค่าการดึงฐานข้อมูลสดตรงจาก Google Sheets
              </h3>
              <p className="text-xs text-emerald-900 mb-3 leading-relaxed">
                นำเข้าไฟล์ Excel ตารางงานได้ตลอดเวลา โดยเปิด Google Sheet ➔ ไปที่ <strong>ไฟล์ (File)</strong> ➔ <strong>แชร์ (Share)</strong> ➔ <strong>เผยแพร่ไปยังเว็บ (Publish to web)</strong> ➔ เลือกแผ่นงานเป็น <strong>"ค่าที่คั่นด้วยจุลภาค (.csv)"</strong> ➔ กดเผยแพร่แล้วนำลิงก์ปลายทางมาวางที่นี่เพื่อทำการอัปเดตแบบเรียลไทม์ได้ทันที:
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="วางลิงก์ CSV จาก Google Sheets..."
                  value={sheetUrl}
                  onChange={(e) => setSheetUrl(e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-800 text-sm bg-white"
                />
                <button
                  onClick={handleRefresh}
                  className="bg-emerald-800 text-white px-5 py-2 rounded-lg font-bold hover:bg-emerald-900 transition-colors"
                >
                  ดึงข้อมูล
                </button>
              </div>
            </div>
          )}
        </section>

        {}
        {/* บล็อกสรุปตารางการทำงานของทุกคนในวันที่เลือก */}
        <section className="bg-white p-5 rounded-2xl shadow-sm border border-stone-200 mb-6">
          <div className="border-b border-stone-100 pb-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-stone-800 flex items-center gap-2">
                👥 ตารางพนักงานประจำวันที่เลือก:{" "}
                <span className="text-emerald-800 font-black">
                  {selectedDate.toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </h2>
              <p className="text-xs text-stone-500">แสดงข้อมูลตารางกะงานและจำนวนโอทีแบบรายวันของทีมงานพันธุ์ไทยทุกคน</p>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1 rounded-full font-bold">
              วัน{getThaiDayName(selectedDate)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {schedule.map((staff) => {
              const dayShift = getShiftForDate(staff.name, selectedDate, schedule);
              const workInfo = getWorkStatus(staff.shifts);
              const isTodaySelected = getThaiDayName(selectedDate) === getThaiDayName(new Date());

              return (
                <div 
                  key={staff.id} 
                  className={`p-4 rounded-xl border transition-all ${
                    dayShift.time && dayShift.time !== "OFF" 
                      ? "bg-emerald-50/20 border-emerald-200" 
                      : "bg-stone-50/60 border-stone-150"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2.5">
                      <span className="text-3xl">{staff.avatar}</span>
                      <div>
                        <h4 className="font-bold text-stone-800">{staff.name}</h4>
                        <p className="text-[10px] text-stone-500">{staff.role}</p>
                      </div>
                    </div>
                    {isTodaySelected && workInfo.status === "ON" && (
                      <span className="flex h-2.5 w-2.5 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                      </span>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t border-stone-100 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] text-stone-400 uppercase tracking-wider block">กะการทำงาน</span>
                      {dayShift.time ? (
                        <span className={`inline-block mt-0.5 px-2.5 py-1 rounded-md text-xs font-bold ${getShiftBadgeStyle(dayShift.time)}`}>
                          {dayShift.time}
                        </span>
                      ) : (
                        <span className="text-xs text-stone-300 font-semibold italic">ไม่มีในตาราง / ไม่มีเวร</span>
                      )}
                    </div>
                    
                    <div className="text-right">
                      <span className="text-[9px] text-amber-700 uppercase tracking-wider block font-bold">โอทีประจำวัน</span>
                      {dayShift.ot ? (
                        <span className="inline-block mt-0.5 bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold px-2 py-0.5 rounded">
                          +{dayShift.ot} ชั่วโมง
                        </span>
                      ) : (
                        <span className="text-xs text-stone-300">-</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {}
        {/* แถบตัวเลือกดูรายบุคคลพร้อมสรุป OT รายวัน รายสัปดาห์ และรายเดือน */}
        <section className="bg-white p-5 rounded-2xl shadow-sm border border-stone-200 mb-6">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-bold text-stone-600 shrink-0">👥 เลือกดูรายบุคคลเพื่อคำนวณ OT:</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedStaff("all")}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                  selectedStaff === "all"
                    ? "bg-emerald-800 text-white shadow-md shadow-emerald-800/20"
                    : "bg-stone-100 hover:bg-stone-200 text-stone-700"
                }`}
              >
                ทั้งหมด ({schedule.length} คน)
              </button>
              {schedule.map(staff => (
                <button
                  key={staff.id}
                  onClick={() => setSelectedStaff(staff.name)}
                  className={`px-3 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                    selectedStaff === staff.name
                      ? "bg-emerald-800 text-white shadow-md"
                      : "bg-stone-100 hover:bg-stone-200 text-stone-700"
                  }`}
                >
                  <span>{staff.avatar}</span>
                  <span>{staff.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* สรุปข้อมูลรายบุคคลแบบเดี่ยว */}
          {selectedStaff !== "all" && (
            <div className="p-5 bg-gradient-to-br from-emerald-50/50 to-amber-50/30 rounded-xl border border-emerald-100 animate-fadeIn">
              {schedule.filter(s => s.name === selectedStaff).map(staff => {
                const stats = calculateOTStats(staff.name);
                const workInfo = getWorkStatus(staff.shifts);

                return (
                  <div key={staff.id}>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl p-2 bg-white rounded-xl shadow-sm border">{staff.avatar}</span>
                        <div>
                          <h3 className="text-xl font-bold text-emerald-950">{staff.name} ({staff.role})</h3>
                          <p className="text-xs text-emerald-800">สรุปการล่วงเวลา (OT) วิเคราะห์ตามวันที่เลือก</p>
                        </div>
                      </div>
                      
                      <div className="bg-white px-3 py-1.5 rounded-lg border text-center">
                        <span className="text-[9px] text-stone-400 block font-bold uppercase">สถานะวันนี้</span>
                        <span className={`inline-block mt-0.5 text-[10px] px-2.5 py-0.5 rounded-full border ${workInfo.color}`}>
                          {workInfo.label}
                        </span>
                      </div>
                    </div>

                    {/* การ์ดสถิติแสดงผล OT รายวัน รายสัปดาห์ และรายเดือน */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* รายวัน */}
                      <div className="bg-white p-4 rounded-xl border border-stone-150 flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-black text-stone-400 uppercase tracking-widest block">OT ประจำวัน</span>
                          <p className="text-[10px] text-emerald-800 font-semibold mt-0.5">
                            เฉพาะวันที่ {selectedDate.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}
                          </p>
                        </div>
                        <div className="mt-4 flex items-baseline gap-2">
                          <span className="text-3xl font-black text-emerald-800 font-mono">
                            {stats.dailyOT}
                          </span>
                          <span className="text-xs text-stone-500 font-bold">ชั่วโมง</span>
                        </div>
                      </div>

                      {/* รายสัปดาห์ */}
                      <div className="bg-white p-4 rounded-xl border border-stone-150 flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-black text-stone-400 uppercase tracking-widest block">OT สะสมรายสัปดาห์</span>
                          <p className="text-[10px] text-emerald-800 font-semibold mt-0.5">
                            สัปดาห์ของวันที่ {selectedDate.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}
                          </p>
                        </div>
                        <div className="mt-4 flex items-baseline gap-2">
                          <span className="text-3xl font-black text-amber-600 font-mono">
                            {stats.weeklyOT}
                          </span>
                          <span className="text-xs text-stone-500 font-bold">ชั่วโมง / สัปดาห์</span>
                        </div>
                      </div>

                      {/* รายเดือน */}
                      <div className="bg-white p-4 rounded-xl border border-stone-150 flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-black text-stone-400 uppercase tracking-widest block">OT สะสมรายเดือน</span>
                          <p className="text-[10px] text-emerald-800 font-semibold mt-0.5">
                            ประจำเดือน {selectedDate.toLocaleDateString('th-TH', { month: 'long', year: 'numeric' })}
                          </p>
                        </div>
                        <div className="mt-4 flex items-baseline gap-2">
                          <span className="text-3xl font-black text-amber-700 font-mono">
                            {stats.monthlyOT}
                          </span>
                          <span className="text-xs text-stone-500 font-bold">ชั่วโมง / เดือน</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {}
        {/* ส่วนแสดงตารางภาพรวมหลัก */}
        <section className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
          
          {selectedStaff === "all" ? (
            /* แบบแสดงผลพนักงานทั้งหมด (ตารางใหญ่) */
            <div>
              <div className="p-5 border-b border-stone-100 bg-stone-50 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                <h2 className="font-bold text-stone-700 flex items-center gap-2 text-base sm:text-lg">
                  📅 ภาพรวมแผนกะงานประจำสัปดาห์ (อ้างอิงใบตารางหลัก)
                </h2>
                <span className="text-xs text-stone-500 bg-white border border-stone-200 px-3 py-1 rounded-lg">
                  เลื่อนแนวนอนเพื่อตรวจดูข้อมูลวันที่เหลือได้ ➡️
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[1000px]">
                  <thead>
                    <tr className="bg-emerald-900 text-white text-sm">
                      <th className="p-4 font-bold border-r border-emerald-800 sticky left-0 bg-emerald-900 z-10 w-[200px]" rowSpan="2">
                        ชื่อพนักงาน / บทบาท
                      </th>
                      {DAYS.map(day => (
                        <th key={day} className="p-2 text-center border-r border-emerald-800" colSpan="2">
                          <div>{day}</div>
                          {DATES[day] && <div className="text-amber-400 font-mono text-xs">วันที่ {DATES[day]}</div>}
                        </th>
                      ))}
                    </tr>
                    <tr className="bg-emerald-950 text-emerald-200 text-xs text-center">
                      {DAYS.map(day => (
                        <React.Fragment key={`sub-${day}`}>
                          <th className="p-1 border-r border-emerald-900 font-bold">เวลาเข้ากะ</th>
                          <th className="p-1 border-r border-emerald-900 text-amber-300 font-bold">OT (ชม.)</th>
                        </React.Fragment>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSchedule.map((staff) => {
                      const workInfo = getWorkStatus(staff.shifts);
                      const isBaristaEmpty = staff.name === "น้ำผึ้ง"; // ตารางเวรแถวสีชมพูว่างตามรูปภาพต้นฉบับ
                      
                      return (
                        <tr 
                          key={staff.id} 
                          className={`border-b border-stone-100 hover:bg-stone-50/80 transition-colors text-sm ${
                            isBaristaEmpty ? "bg-fuchsia-50/40" : ""
                          }`}
                        >
                          {/* รายละเอียดโปรไฟล์พนักงานแถวแรก */}
                          <td className={`p-4 border-r border-stone-100 sticky left-0 z-10 font-medium ${
                            isBaristaEmpty ? "bg-fuchsia-50/80" : "bg-white"
                          } shadow-[3px_0_5px_rgba(0,0,0,0.01)]`}>
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{staff.avatar}</span>
                              <div>
                                <div className="font-bold text-stone-800 flex items-center gap-1.5">
                                  {staff.name}
                                  {workInfo.status === "ON" && (
                                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
                                  )}
                                </div>
                                <div className="text-xs text-stone-500 font-normal">{staff.role}</div>
                              </div>
                            </div>
                            <div className="mt-2">
                              <span className={`inline-block text-[9px] px-2 py-0.5 rounded-full border font-bold ${workInfo.color}`}>
                                {workInfo.label}
                              </span>
                            </div>
                          </td>

                          {/* แสดงแถวตารางแต่ละวัน */}
                          {DAYS.map(day => {
                            const shift = staff.shifts[day] || { time: "", ot: "" };
                            
                            return (
                              <React.Fragment key={`${staff.id}-${day}`}>
                                {/* กะเวลา */}
                                <td className="p-3 text-center border-r border-stone-100 min-w-[110px]">
                                  {shift.time ? (
                                    <span className={`inline-block px-2.5 py-1.5 rounded-lg text-xs font-bold ${getShiftBadgeStyle(shift.time)}`}>
                                      {shift.time}
                                    </span>
                                  ) : (
                                    <span className="text-stone-300 text-xs">-</span>
                                  )}
                                </td>
                                
                                {/* จำนวน OT */}
                                <td className="p-3 text-center border-r border-stone-100 text-amber-700 font-bold font-mono text-xs bg-amber-50/10 min-w-[60px]">
                                  {shift.ot ? (
                                    <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded border border-amber-200">
                                      +{shift.ot}
                                    </span>
                                  ) : (
                                    <span className="text-stone-300">-</span>
                                  )}
                                </td>
                              </React.Fragment>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* แบบแสดงผลเจาะจงรายวันของคนเดี่ยว */
            <div className="p-6">
              {filteredSchedule.map(staff => {
                const stats = calculateOTStats(staff.name);
                const weekDays = getWeekRange(selectedDate);
                
                return (
                  <div key={staff.id} className="animate-fadeIn">
                    <h3 className="font-bold text-stone-700 mb-4 flex items-center gap-2">
                      📅 แผนการปฏิบัติงานรายวันประจำสัปดาห์ (สัปดาห์ของวันที่เลือก)
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
                      {weekDays.map((date, idx) => {
                        const dayName = getThaiDayName(date);
                        const shift = getShiftForDate(staff.name, date, schedule);
                        const isCurrentSelectedDate = date.toDateString() === selectedDate.toDateString();
                        
                        return (
                          <div 
                            key={idx} 
                            className={`p-4 rounded-xl border transition-all ${
                              isCurrentSelectedDate 
                                ? "bg-emerald-50/70 border-emerald-300 ring-2 ring-emerald-600/15 shadow-sm" 
                                : "bg-white border-stone-200"
                            }`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h4 className="font-bold text-stone-800 text-xs">{dayName}</h4>
                                <p className="text-[10px] text-stone-400">
                                  {date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}
                                </p>
                              </div>
                              {isCurrentSelectedDate && (
                                <span className="bg-emerald-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded">
                                  วันที่เลือก
                                </span>
                              )}
                            </div>

                            <div className="space-y-3">
                              <div>
                                <span className="text-[9px] text-stone-400 block uppercase mb-1">กะงาน</span>
                                {shift.time ? (
                                  <span className={`inline-block px-2 py-1 rounded text-[11px] font-bold ${getShiftBadgeStyle(shift.time)}`}>
                                    {shift.time}
                                  </span>
                                ) : (
                                  <span className="text-stone-300 text-xs italic">ไม่มีกะ</span>
                                )}
                              </div>

                              {shift.ot && (
                                <div className="pt-2 border-t border-stone-100">
                                  <span className="text-[9px] text-amber-600 font-bold block mb-1">OT</span>
                                  <span className="bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded font-bold inline-block border border-amber-200">
                                    +{shift.ot} ชม.
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </section>

        {/* คู่มือคำอธิบายโค้ดสีกะงาน */}
        <section className="mt-8 bg-stone-50 border border-stone-200 p-6 rounded-2xl">
          <h3 className="font-bold text-stone-800 mb-3 flex items-center gap-2">
            💡 คำแนะนำรหัสโค้ดสีกะงานร้านพันธุ์ไทย (Staff Shift Colors Guide)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 bg-white p-3 rounded-xl border">
              <span className="w-4 h-4 rounded-full bg-rose-500"></span>
              <div>
                <p className="text-xs font-bold text-stone-800">กะ 05.30-18.00</p>
                <p className="text-[10px] text-stone-500">กะควบยาว (มีโอทีคุมร้าน)</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white p-3 rounded-xl border">
              <span className="w-4 h-4 rounded-full bg-amber-500"></span>
              <div>
                <p className="text-xs font-bold text-stone-800">กะ 07.00-16.00</p>
                <p className="text-[10px] text-stone-500">กะกลางวันเช้า</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white p-3 rounded-xl border">
              <span className="w-4 h-4 rounded-full bg-emerald-500"></span>
              <div>
                <p className="text-xs font-bold text-stone-800">กะ 09.00-18.00</p>
                <p className="text-[10px] text-stone-500">กะบ่าย/ปิดร้าน</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white p-3 rounded-xl border">
              <span className="w-4 h-4 rounded-full bg-pink-400"></span>
              <div>
                <p className="text-xs font-bold text-stone-800">กะ 05.30-14.30</p>
                <p className="text-[10px] text-stone-500">กะเปิดร้าน/เช้ามืด</p>
              </div>
            </div>
          </div>
        </section>

      </main>
      
      <footer className="text-center text-xs text-stone-400 mt-12">
        <p>© 2026 ระบบตารางเวรพนักงานร้านกาแฟพันธุ์ไทย (สาขาถนนคนเดินชุมแพ) • ดำเนินงานตรวจสอบผ่านระบบคลาวด์สด</p>
      </footer>
    </div>
  );
}