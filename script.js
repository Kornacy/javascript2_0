(function () {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')
  const cw1_one = document.getElementById('cw1_one')
  const select = document.getElementById('select')

  example.addEventListener("click", function () {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  cw1.addEventListener("click", function () {
    answer.textContent = "Loading...";
    setTimeout(() => {  
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = "<ul>" + array.map(item => `<li>${item.title}<br>${item.body}</li>`).join('') + "</ul>";
      })
      }, 500);
  })
  cw1_one.addEventListener("click", function () {
    var selectedValue = select.value;
    answer.textContent = "Loading...";
    setTimeout(() => {
      fetch('https://jsonplaceholder.typicode.com/posts/' + selectedValue, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      .then(response => response.json())
      .then(data => {
        console.log(data);
        answer.innerHTML = "<ul><li>" + data.title + "<br>" + data.body + "</li></ul>";
      })
      }, 500);
  })

  cw2.addEventListener("click", function () {
    //TODO
  })

  cw3.addEventListener("click", function () {
    //TODO
  })

})();
