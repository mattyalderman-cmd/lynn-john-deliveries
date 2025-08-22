import { useRouter } from "next/router";

export default function ThankYou() {
  const router = useRouter();
  const { meal } = router.query;

  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",background:"linear-gradient(135deg, #e0ffe0, #d0f0ff)",fontFamily:"Arial, sans-serif",padding:"2rem",textAlign:"center"}}>
      <h1 style={{fontSize:"2rem",color:"#0070f3"}}>🎉 Thank You!</h1>
      <p style={{fontSize:"1.2rem",marginTop:"1rem",color:"#333"}}>Your request {meal ? `for ${meal}` : ""} has been sent.</p>
      <button onClick={() => router.push("/")} style={{marginTop:"2rem",padding:"0.6rem 1.2rem",borderRadius:"8px",border:"none",background:"#0070f3",color:"white",fontSize:"1rem",cursor:"pointer"}}>Back to Menu</button>
    </div>
  );
}
