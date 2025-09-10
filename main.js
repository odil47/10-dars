let ism = prompt('Ismingizni kiriting..!');
let familiya = prompt('Familiyangizni kiriting..!');
let yosh = prompt('Yoshingizni kiriting..!');
let bigSmal = +prompt('katta yoki kichik harfda ekanligini belgilang \n 1)katt \n 2)kichik');


document.querySelector('.box').style.width = '500px'
document.querySelector('.box').style.height = '200px'
document.querySelector('.box').style.backgroundColor = 'yellow'
document.querySelector('.box').style.padding = '30px'
document.querySelector('.box').style.borderRadius = '20px'




if (bigSmal === 1) {
    document.querySelector('.ism').textContent = `Ism: ${ism.toUpperCase()}`;
    document.querySelector('.familiya').textContent = `Familiya: ${familiya.toUpperCase()}`;
    document.querySelector('.yosh').textContent = `Yosh: ${yosh.toUpperCase()}`;
}

else if (bigSmal===2){
    document.querySelector('.ism').textContent = `Ism: ${ism.toLowerCase()}`;
    document.querySelector('.familiya').textContent = `Familiya: ${familiya.toLowerCase()}`;
    document.querySelector('.yosh').textContent = `Yosh: ${yosh.toLowerCase()}`;
}
else{

    alert('Iltimos faqat 1 yoki 2 sonlarni kiriting')

//     let ism = prompt('Ismingizni kiriting..!');
// let familiya = prompt('Familiyangizni kiriting..!');
// let yosh = prompt('Yoshingizni kiriting..!');
let bigSmal = +prompt('katta yoki kichik harfda ekanligini belgilang \n 1)katt \n 2)kichik');


document.querySelector('.box').style.width = '500px'
document.querySelector('.box').style.height = '200px'
document.querySelector('.box').style.backgroundColor = 'yellow'
document.querySelector('.box').style.padding = '30px'
document.querySelector('.box').style.borderRadius = '20px'




if (bigSmal === 1) {
    document.querySelector('.ism').textContent = `Ism: ${ism.toUpperCase()}`;
    document.querySelector('.familiya').textContent = `Familiya: ${familiya.toUpperCase()}`;
    document.querySelector('.yosh').textContent = `Yosh: ${yosh.toUpperCase()}`;
}

else if (bigSmal===2){
    document.querySelector('.ism').textContent = `Ism: ${ism.toLowerCase()}`;
    document.querySelector('.familiya').textContent = `Familiya: ${familiya.toLowerCase()}`;
    document.querySelector('.yosh').textContent = `Yosh: ${yosh.toLowerCase()}`;
}
else{

    alert('Iltimos faqat 1 yoki 2 sonlarni kiriting')
    
    
}
}