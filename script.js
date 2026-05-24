const os = require('os');
const path = require('path');

const NEW = document.getElementById("new");
const NOTE = document.getElementsByClassName("note")[0];
const EDIT = document.getElementById('edit');

function writeFile(name, content) {
    const fs = window.require('fs');
    fs.writeFileSync(path.join(os.homedir(), name + '.txt'), content);
}

NEW.addEventListener('click', () => {
    let input = document.createElement('input');
    let title = document.createElement('input');
    let save = document.createElement('button');

    save.textContent = 'Save'
    title.placeholder = 'title'

    input.style.height = 300 + 'px';
    input.style.width = 300 + 'px';

    NOTE.appendChild(title)
    NOTE.appendChild(input)
    NOTE.appendChild(save)
    
    save.addEventListener('click', () => {
        writeFile(title.value, input.value)
    }) 

})


