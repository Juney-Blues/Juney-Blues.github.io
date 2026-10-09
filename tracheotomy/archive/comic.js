//let the complete shitshow begin, i cannot code to save my life so this should be interesting

//stolen code from Rarebit lmao
let currentPage = Number(findGetParameter("pg"));

nextPage = currentPage + 1;
prevPage = currentPage - 1;
//draw page image and additional html
document.getElementById("pageimage").innerHTML = `<img src="${pageList[currentPage].imgUrl}" /> ${pageList[currentPage].additionalHtml ? pageList[currentPage].additionalHtml : ""}`;


setPageLinks(currentPage);
document.querySelector(".nextpage").addEventListener("click", goToPage)
document.querySelector(".prevpage").addEventListener("click", goToPage)

document.body.className = pageList[currentPage].theme

function findGetParameter(parameterName) { //function used to write a parameter to append to the url, to give each comic page its own unique url
    let result = null,
    tmp = []; 
    let items = location.search.substr(1).split("&");
    for (let index = 0; index < items.length; index++) {
        tmp = items[index].split("=");
        if (tmp[0] === parameterName) result = decodeURIComponent(tmp[1]);
    }
    return result;
}


/*	old janky button functions
function next()
{

	if (nextPage > pageList.length - 1){
		nextPage = currentPage;
	}
		
	window.location.href = `?pg=${nextPage}`;

}

function prev()
{

		if (prevPage < 0){
		prevPage = currentPage;
	}
	window.location.href = `?pg=${prevPage}`;
	
}
*/
function setPageLinks(pg) {
  let nextPage = document.querySelector(".nextpage")
  let prevPage = document.querySelector(".prevpage")

  nextPage.href = "?pg=" + (pg + 1)
  prevPage.href = "?pg=" + (pg - 1)

  if (pg - 1 < 0) { prevPage.style.display = "none" }
  else { prevPage.style.display = "unset" }

  if (pg + 1 >= pageList.length) { nextPage.style.display = "none" }
  else { nextPage.style.display = "unset" }
}

function goToPage(event) {
  event.preventDefault()
  history.pushState(null, '', this.href); 

  let linkedPage = parseInt(this.href.split("=")[1])
  currentPage = linkedPage

  // Set new links for page arrows
  setPageLinks(linkedPage)
  //clear image
  document.querySelector("#pageimage img").src = ""
  // Set new image
  document.getElementById("pageimage").innerHTML = `<img src="${pageList[linkedPage].imgUrl}" /> ${pageList[linkedPage].additionalHtml ? pageList[linkedPage].additionalHtml : ""}`;
  //get new theme
  document.body.className = pageList[currentPage].theme
  // Scroll Up 
  window.scrollTo(0, 0);
}


