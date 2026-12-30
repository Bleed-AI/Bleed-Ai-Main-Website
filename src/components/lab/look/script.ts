/** The second look of the homepage, a proposal: /?look=2 switches it on for this tab, /?look=1 off. Runs before the first paint, so nothing flashes.
 *  Without it nothing on the page changes. Rules: look.css. */
export const LOOK = `(function(){try{var q=new URLSearchParams(location.search).get("look");if(q==="2")sessionStorage.setItem("lab-look","2");else if(q)sessionStorage.removeItem("lab-look");if(q==="2"||(!q&&sessionStorage.getItem("lab-look")==="2"))document.documentElement.setAttribute("data-look","2")}catch(e){}})();`;
