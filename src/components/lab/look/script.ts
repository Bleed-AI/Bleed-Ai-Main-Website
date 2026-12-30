/** The look of the proposed homepage. "2" (Claude's pick, 30 December evening): the drop as the b of the name, and a printed headline letter.
 *  "1": today's logo and letter. /?look=1 and /?look=2 switch it for this tab. Runs before the first paint, so nothing flashes. Rules: look.css. */
export const LOOK = `(function(){var v="2";try{var q=new URLSearchParams(location.search).get("look");if(q==="1"||q==="2")sessionStorage.setItem("lab-look",q);v=q==="1"||q==="2"?q:(sessionStorage.getItem("lab-look")||"2")}catch(e){}if(v==="2")document.documentElement.setAttribute("data-look","2")})();`;
