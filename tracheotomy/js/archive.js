
let combinedlist = pageList.concat(archiveList)

combinedlist.sort((a,b) => a.date > b.date)
combinedlist.reverse()
console.log(combinedlist)

let archiveString = ""
combinedlist.forEach(item => {
    let date = item.date.toLocaleDateString()
    let link = item.url ? item.url : item.pgNum ? "../?pg=" + item.pgNum : ""
    let title = item.title ? item.title : item.pgNum ? "Page " + item.pgNum : "Update"
    archiveString += `<li><b>${date}</b> - <a href="${link}">${title}</a></li>`
})
document.querySelector(".archivecontainer").innerHTML = "<ul>" + archiveString + "</ul>"

/*Wonderful code by FlaringK but unfortunately it kinda relied on both arrays being sorted by date in the first place, which they can't be for page order reasons. whoops
let pageListClone = pageList
let archiveListClone = archiveList
let totalcount = pageList.length + archiveList.length
for (let i = 0; i < totalcount ; i++) {
  let page = pageListClone[0]
  let archive = archiveListClone[0]

  console.log(page, archive)

  if(!page) {
    orderedList.push(archiveListClone.shift())
    continue
  }

  if(!archive) {
    orderedList.push(pageListClone.shift())
    continue
  }

  console.log("vriska", page.date > archive.date)

  if(page.date < archive.date) {
    orderedList.push(pageListClone.shift())
  } else {
    orderedList.push(archiveListClone.shift())
  }
}

console.log(orderedList)
*/




