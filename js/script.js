const mode = document.querySelector('.mode-switch')
const modeImg = document.querySelector('.mode-switch-img')
const header = document.querySelector('header')
const nav = document.querySelector('nav')
const main = document.querySelector('main')
const btns = document.querySelectorAll('.btn-nav')
const logo = document.querySelector('.logo')
const body = document.querySelector('body')
const sections = document.querySelectorAll('section')
const sectionsP = document.querySelectorAll('section p')
const sectionsBtn = document.querySelectorAll('section button')
const h3 = document.querySelectorAll('h3')
const h2 = document.querySelector('h2')
const inputs = document.querySelectorAll('.toggle-switch')
const labels = document.querySelectorAll('label')
const circles = document.querySelectorAll('.circle')
inputs.forEach(input => {
	input.addEventListener('click', event => {
		const label = input.parentNode.querySelector('label')
		const circle = label.querySelector('.circle')
		circle.classList.toggle('circle-off')
		circle.classList.toggle('circle-on')
		label.classList.toggle('label-off')
		label.classList.toggle('label-on')
	})
})
const all = () => {
	sections.forEach( section => {
			section.style.display='block'
		
});
}
const active = () => {
	sections.forEach( section => {
		const input = section.querySelector('.toggle-switch');
		if(!input.checked)
		{
			
			section.style.display='none'
		}
		else{
			section.style.display='block'
		}
});
}
const InActive = () => {
	sections.forEach( section => {
		const input = section.querySelector('.toggle-switch');
		if(input.checked)
		{
			
			section.style.display='none'
		}
		else{
			section.style.display='block'
		}
});
}

btns[0].addEventListener('click',all)
btns[1].addEventListener('click',active)
btns[2].addEventListener('click',InActive)
let i = 1
const noon = () => {
	if (i % 2) {
		body.style.background = 'linear-gradient(180deg, #04091B 0%, #091540 100%)'
		header.style.backgroundColor = '#202535'
		header.style.Color = '#fbfdfe'
		header.style.boxShadow = 'none'
		mode.style.backgroundColor = '#2F364B'
		modeImg.src = './img/icon-sun.svg'
		logo.src = './img/logo-dark.svg'
		nav.style.Color = '#fbfdfe'
		console.log('g')
		btns.forEach(e => {
			e.style.backgroundColor = '#2F364B'
			e.style.color = '#FBFDFE'
			e.style.boxShadow = 'none'
		})
		sections.forEach(e => {
			e.style.backgroundColor = '#202535'
			e.style.boxShadow = 'none'
			e.style.boxShadow = '0px 0px 2px #d6e2f5'
		})
		sectionsP.forEach(e => {
			e.style.color = '#FBFDFE'
		})
		sectionsBtn.forEach(e => {
			e.style.background = '#2F364B'
			e.style.color = '#FBFDFE'
		})
		h3.forEach(e => {
			e.style.color = '#FBFDFE'
		})
		h2.style.color = '#FBFDFE'
	} else {
		body.style.background = 'linear-gradient(180deg, #EBF2FC 0%, #EEFBF9 100%)'
		header.style.backgroundColor = '#fbfdfe'
		header.style.Color = '#fbfdfe'
		header.style.boxShadow = '3px 3px 3px #d6e2f5'
		mode.style.backgroundColor = '#EEEEEE'
		modeImg.src = './img/icon-moon.svg'
		logo.src = './img/logo.svg'
		nav.style.Color = '#fbfdfe'
		btns.forEach(e => {
			e.style.backgroundColor = '#FBFDFE'
			e.style.color = '#202535'
			e.style.boxShadow = '3px 3px 3px #d6e2f5'
		})
		sections.forEach(e => {
			e.style.backgroundColor = '#FBFDFE'
			e.style.boxShadow = '3px 3px 3px #d6e2f5'
		})
		sectionsP.forEach(e => {
			e.style.color = '#2F364B'
		})
		sectionsBtn.forEach(e => {
			e.style.background = '#FBFDFE'
			e.style.color = '#2F364B'
		})
		h3.forEach(e => {
			e.style.color = '#2F364B'
		})
		h2.style.color = '#2F364B'
	}
	i++
}
const checked = () => {}
mode.addEventListener('click', noon)
