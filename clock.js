function clock()
{
    const time=new Date();
    


    let hours=time.getHours();
    let ampm="AM";
    if(hours>=12)
    {
       ampm="PM";
    }
    if(hours===0)
    {
        hours=12;
    }
    if(hours>12){hours=hours-12;}
    hours=hours.toString().padStart(2,"0");
     const min=time.getMinutes().toString().padStart(2,"0");
      const sec=time.getSeconds().toString().padStart(2,"0");
      const string=`${hours}:${min}:${sec}  ${ampm}`;
      document.getElementById("div2").textContent=string;

}
clock();
setInterval(clock,1000);