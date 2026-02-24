// content.js

function deleteParentDiv(element) {
    let parentElement = element;
    for (let i = 0; i < 6; i++) {
        parentElement = parentElement.parentElement;
        if (!parentElement) {
            return;
        }
    }
    parentElement.remove();
}


function findLinkedInPolls() {
  const pollContainers = document.querySelectorAll('.update-components-poll');
    pollContainers.forEach(container => {
        deleteParentDiv(container); 
    });
}

// Delete polls on page load
document.addEventListener('DOMContentLoaded', findLinkedInPolls);


// Listen for changes in the DOM and delete new polls
const observer = new MutationObserver(findLinkedInPolls);
observer.observe(document.body, { childList: true, subtree: true });

