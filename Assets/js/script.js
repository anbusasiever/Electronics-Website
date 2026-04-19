//Change Img
function changeImg(this) {
    // Swap the current src with the data-alt-src
    let temp = this.src;
    this.src = this.getAttribute('data-alt-src');
    this.setAttribute('data-alt-src', temp);
  }