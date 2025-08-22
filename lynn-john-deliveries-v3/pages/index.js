import { useRouter } from "next/router";

const meals = [
  { name: "Cheese and Potato Pie", img: "https://images.unsplash.com/photo-1603133872878-684f98a545b0?auto=format&fit=crop&w=600&q=80" },
  { name: "Roast Dinner", img: "https://images.unsplash.com/photo-1600891965053-d5c9b3f0a6c5?auto=format&fit=crop&w=600&q=80" },
  { name: "Lamb Chops", img: "https://images.unsplash.com/photo-1601314167094-6f3bafcd7e57?auto=format&fit=crop&w=600&q=80" },
  { name: "Air Fryer Chicken", img: "https://images.unsplash.com/photo-1617196039897-2a86bb7cd4e7?auto=format&fit=crop&w=600&q=80" },
  { name: "Beef Curry", img: "https://images.unsplash.com/photo-1617196039897-4328a7b42199?auto=format&fit=crop&w=600&q=80" },
];

export default function Home() {
  const router = useRouter();

  const requestMeal = async (meal) => {
    try {
      const res = await fetch("/api/request-meal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meal }),
      });
      if (res.ok) {
        router.push(`/thank-you?meal=${encodeURIComponent(meal)}`);
      } else {
        alert("❌ Failed to send request. Please try again.");
      }
    } catch (err) {
      alert("⚠️ Error sending request. Please try again.");
    }
  };

  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",background:"linear-gradient(135deg, #f9f9f9, #e0f7fa)",fontFamily:"Arial, sans-serif",padding:"2rem"}}>
      <header style={{textAlign:"center",marginBottom:"2rem",display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div style={{width:"80px",height:"80px",borderRadius:"50%",background:"#0070f3",display:"flex",justifyContent:"center",alignItems:"center",color:"white",fontWeight:"bold",fontSize:"1.5rem",marginBottom:"1rem",boxShadow:"0 4px 12px rgba(0,0,0,0.2)"}}>L&J</div>
        <h1 style={{fontSize:"2.5rem",margin:0,color:"#0070f3"}}>Lynn & John Deliveries</h1>
        <p style={{fontSize:"1.2rem",color:"#333"}}>Home-cooked meals, delivered with love ❤️</p>
      </header>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:"1.5rem",width:"100%",maxWidth:"900px"}}>
        {meals.map((meal) => (
          <div key={meal.name} style={{background:"white",borderRadius:"12px",padding:"1rem",boxShadow:"0 4px 12px rgba(0,0,0,0.1)",display:"flex",flexDirection:"column",alignItems:"center"}}>
            <img src={meal.img} alt={meal.name} style={{width:"100%",height:"150px",objectFit:"cover",borderRadius:"8px"}} />
            <h2 style={{fontSize:"1.2rem",margin:"0.75rem 0",color:"#444",textAlign:"center"}}>{meal.name}</h2>
            <button onClick={() => requestMeal(meal.name)} style={{marginTop:"0.5rem",padding:"0.6rem 1.2rem",borderRadius:"8px",border:"none",background:"#0070f3",color:"white",fontSize:"1rem",cursor:"pointer"}}>Request</button>
          </div>
        ))}
      </div>
      <footer style={{marginTop:"auto",paddingTop:"2rem",color:"#555"}}>
        <p>© {new Date().getFullYear()} Lynn & John Deliveries</p>
      </footer>
    </div>
  );
}
