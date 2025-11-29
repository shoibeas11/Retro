const btn = document.getElementById('myBtn');
const tooltip = document.getElementById('toolTip');

btn.addEventListener('mouseenter', () => {
  tooltip.classList.remove('opacity-0'); // show tooltip
  tooltip.classList.add('opacity-100');
});

btn.addEventListener('mouseleave', () => {
  tooltip.classList.remove('opacity-100'); // hide tooltip
  tooltip.classList.add('opacity-0');
});


const btnTwo = document.getElementById('myBtnTwo');
const tooltipTwo = document.getElementById('toolTipTwo');

btnTwo.addEventListener('mouseenter', () => {
  tooltipTwo.classList.remove('opacity-0'); // show tooltip
  tooltipTwo.classList.add('opacity-100');
});

btnTwo.addEventListener('mouseleave', () => {
  tooltipTwo.classList.remove('opacity-100'); // hide tooltip
  tooltipTwo.classList.add('opacity-0');
});



const btnThree = document.getElementById('myBtnThree');
const tooltipThree = document.getElementById('toolTipThree');

btnThree.addEventListener('mouseenter', () => {
  tooltipThree.classList.remove('opacity-0'); // show tooltip
  tooltipThree.classList.add('opacity-100');
});

btnThree.addEventListener('mouseleave', () => {
  tooltipThree.classList.remove('opacity-100'); // hide tooltip
  tooltipThree.classList.add('opacity-0');
});














//------------- data gulo fetch kore niya asa hoice -------------//

const loadData = async (isShowAll, inputValue = '') => { 
  let url = '';
  if(inputValue === ''){
    url = 'https://openapi.programming-hero.com/api/retro-forum/posts';
  }else{
    url = `https://openapi.programming-hero.com/api/retro-forum/posts?category=${inputValue}`;
  }
  const res = await fetch(url);
  const data = await res.json();
  const posts = data.posts;
  displayPosts(posts, isShowAll);  // data gulo ke display korar jonno displayPosts function ee pathano hoice //
};

const displayPosts = (posts, isShowAll) => {
  const postsContainer = document.getElementById('posts-container');

  postsContainer.textContent = '';

  const showMore = document.getElementById('showMore')
  if(posts.length > 3 && !isShowAll){
    showMore.classList.remove('hidden');
  }else{
    showMore.classList.add('hidden');
  }
  if(!isShowAll){
    posts = posts.slice(0,3);
  }
  

  posts.forEach(element => {
    let bgActive = '';
    if(element.isActive === true){
      bgActive = 'bg-green-400';
    }else{
      bgActive = 'bg-red-400';
    }

    const postsCard = document.createElement('div');
    postsCard.classList = `w-full flex flex-row justify-between mb-4`;
    postsCard.innerHTML = `
      <div class="w-full rounded-2xl bg-gray-100">
                    <div class="flex flex-row w-full h-[230px]">
                        <div class="w-[21%] h-full relative">
                            <img class="mt-10 ml-10 w-[80px] h-[80px] bg-black rounded-2xl" src="${element.image}" alt="">
                            <div class="w-[13px] h-[13px] border-2 border-white rounded-full ${bgActive} absolute top-10 left-27"></div>
                        </div>
                        <div class="flex flex-col w-[79%] h-full">
                            <p class="pt-10 text-sm text-4ray-400 font-semibold">
                                # ${element.category} <span class="text-gray-400"> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Author : <span class="text-gray-400">${element.author.name}</span></span>
                            </p>
                            <p class="text-2xl font-semibold pt-2">
                                ${element.title}
                            </p>
                            <p class="text-sm text-gray-400 font-semibold pt-2 pr-12">
                                ${element.description}
                            </p>
                            <hr class="border-dashed w-[90%] bg-gray-400 mt-6">
                            <div class="flex flex-row">
                                <p class="text-sm text-gray-400 font-semibold pt-4">
                                    <i class="fa-regular fa-comment"></i>
                                    <span class="pl-2">${element.comment_count}</span>
                                </p>
                                <p class="text-sm text-gray-400 font-semibold pt-4 pl-8">
                                    <i class="fa-regular fa-eye"></i>
                                    <span class="pl-2">${element.view_count}</span>
                                </p>
                                <p class="text-sm text-gray-400 font-semibold pt-4 pl-8">
                                    <i class="fa-solid fa-clock"></i>
                                    <span class="pl-2">${element.posted_time}</span>
                                </p>
                                <button onclick="markIsRead('${element.title}','${element.view_count}')" class="w-[32px] h-[32px] bg-green-500 mt-2 ml-64 rounded-full">
                                    <i class="fa-solid fa-book text-white text-sm"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
    `;
    postsContainer.appendChild(postsCard); 
  });
  loadingSpinner(false);
  
};




const markIsRead = (title, viewCount) => {
  const readCount = document.getElementById('readCount');
  const readCountInnerText = readCount.innerText;
  const readCountInnerTextParseInt = parseInt(readCountInnerText);
  const newCount = readCountInnerTextParseInt + 1;
  readCount.innerText = newCount;


  const read = document.getElementById('mark-is-read');
    const addMark = document.createElement('div');
    addMark.classList = `w-full flex flex-row h-[70px] bg-white rounded-2xl mt-6 ml-[7%] mb-4`;
    addMark.innerHTML = `
                              <p class="w-[75%] h-full p-4 text-base text-gray-600">
                                  ${title}
                              </p>
                              <p class="w-[25%] h-full text-gray-400 pt-6">
                                  <i class="fa-regular fa-eye"></i>
                                  <span class="pl-2">${viewCount}</span>
                              </p>
  `;
  read.appendChild(addMark);
};



window.addEventListener('DOMContentLoaded', () => {
  loadData(); 
});


const search = () =>{
  
 const input = document.getElementById('input');
 const inputValue = input.value;
 if(input.value !== ''){
  loadingSpinner(true);
 }else{
  loadingSpinner(false);
 }

 loadData(inputValue);
 input.value = '' ;
};


const loadingSpinner = (isLoading) => {
  const spinner = document.getElementById('spinner');
  if(isLoading){
    spinner.classList.remove('hidden');
  }else{
    spinner.classList.add('hidden');
  }
  
};






const latestData = async () => {
  const res = await fetch('https://openapi.programming-hero.com/api/retro-forum/latest-posts');
  const data = await res.json();
  showLatest(data);
}


const showLatest = (data) => {
  const latestContainer = document.getElementById('latestContainer');
  data.forEach(deta => {
    console.log(deta);
    const createDiv = document.createElement('div');
    createDiv.classList = `card bg-base-100 w-96 shadow-sm border border-gray-300`;
    createDiv.innerHTML = `
                        <figure>
                            <img class="w-[90%] mt-4 rounded-2xl"
                            src="${deta.cover_image}"
                            alt="Shoes" />
                        </figure>
                        <div class="card-body">
                            <p class="text-sm text-gray-400 font-semibold pt-4">
                                <i class="fa-regular fa-calendar"></i>
                                <span class="pl-2">${deta.author?.posted_date || 'No Data'}</span>
                            </p>
                            <p class="text-xl font-semibold">${deta.title}</p>
                            <p>${deta.description}</p>
                            <div class="flex flex-row">
                                <img class="w-[60px] h-[60px] bg-green-400 bg-cover bg-no-repeat mt-2 rounded-full " src="${deta.profile_image}" alt="">
                                <div class="flex flex-col">
                                    <p class="text-base font-semibold pt-4 pl-4">${deta.author.name}</p>
                                    <p class="text-sm text-gray-400 pl-4">${deta.author?.designation || 'No designation'}</p>
                                </div>
                            </div>
                        </div>
    `;
    latestContainer.appendChild(createDiv);
  })
 
};



const showAll = () => {
  loadData(true);
}

latestData();






