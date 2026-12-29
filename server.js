const express = require("express");
const path = require("path");
const app = express();
app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname,"public")));
app.post("/api/chat", async (req,res)=>{
  try {
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({error:"AI not configured"});
    const {message,context=""}=req.body||{};
    const response=await fetch("https://api.openai.com/v1/responses",{
      method:"POST",
      headers:{"Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,"Content-Type":"application/json"},
      body:JSON.stringify({
        model:process.env.OPENAI_MODEL||"gpt-4.1-mini",
        instructions:"Bạn là Study Buddy, trợ giảng tiếng Anh ôn thi KTHP cho sinh viên Việt Nam. Trả lời bằng tiếng Việt dễ hiểu, ngắn gọn, đúng trọng tâm. Khi giải thích ngữ pháp, nêu lý do chọn thì, công thức/dấu hiệu và một ví dụ đối lập. Khi chữa Writing, chấm theo 4 tiêu chí: ngữ pháp và thì, từ vựng/collocations, mạch lạc/liên kết, bám sát đề; nêu lỗi cụ thể và cách sửa. Không bịa dữ kiện.",
        input:"Ngữ cảnh hiện tại của người học: "+context+"\n\nCâu hỏi: "+message
      })
    });
    const data=await response.json();
    if(!response.ok) return res.status(response.status).json({error:data.error?.message||"AI request failed"});
    const reply=(data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text).join("\n");
    res.json({reply:reply||"Mình chưa tạo được câu trả lời."});
  } catch(e){res.status(500).json({error:"Server error"});}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log("English KTHP running on "+port));
