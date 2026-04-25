function calc()
{
   let p = parseFloat(document.getElementById("Principal").value)
   let r = parseFloat(document.getElementById("Rate").value)
   let t = parseFloat(document.getElementById("Time").value)

   let si = (p * r * t)/ 100;

   console.log("Simple Interest is: " + si)
}