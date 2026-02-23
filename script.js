let interviewList = [];
let rejectedList = [];
let currentTab = 'all';


const totalCountEl = document.getElementById('totalCount');
const interviewCountEl = document.getElementById('interviewCount');
const rejectedCountEl = document.getElementById('rejectedCount');
const availableJobsCountEl = document.getElementById('availableJobsCount');

const allTabBtn = document.getElementById('allTab');
const interviewTabBtn = document.getElementById('interviewTab');
const rejectedTabBtn = document.getElementById('rejectedTab');

const allJobsSection = document.getElementById('allJobs');
const filteredSection = document.getElementById('filteredSection');


function updateCounts() {
    const totalJobs = allJobsSection.children.length;
    totalCountEl.innerText = totalJobs;
    interviewCountEl.innerText = interviewList.length;
    rejectedCountEl.innerText = rejectedList.length;

    if(currentTab === 'all') availableJobsCountEl.innerText = totalJobs;
    else if(currentTab === 'interview') availableJobsCountEl.innerText = interviewList.length;
    else if(currentTab === 'rejected') availableJobsCountEl.innerText = rejectedList.length;
}

function switchTab(tab){
    currentTab = tab;

    [allTabBtn, interviewTabBtn, rejectedTabBtn].forEach(btn=>{
        btn.classList.remove('bg-purple-500','text-white');
        btn.classList.add('bg-gray-300','text-black');
    });

    if(tab === 'all') allTabBtn.classList.add('bg-purple-500','text-white');
    if(tab === 'interview') interviewTabBtn.classList.add('bg-purple-500','text-white');
    if(tab === 'rejected') rejectedTabBtn.classList.add('bg-purple-500','text-white');

 
    if(tab === 'all'){
        allJobsSection.classList.remove('hidden');
        filteredSection.classList.add('hidden');
    } else {
        allJobsSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderFiltered(tab);
    }

    updateCounts();
}

function renderFiltered(tab){
    filteredSection.innerHTML = '';
    const list = (tab === 'interview') ? interviewList : rejectedList;

    if(list.length === 0){
        filteredSection.innerHTML = `
            <div class="bg-white rounded-xl shadow-lg p-10 text-center">
                <i class="fa-solid fa-briefcase text-5xl text-gray-400 mb-4"></i>
                <h3 class="text-xl font-bold mb-2">No Jobs Available</h3>
                <p class="text-gray-500">Check back soon for new job opportunities</p>
            </div>
        `;
        return;
    }

    list.forEach(companyName=>{
        const jobCard = [...allJobsSection.children].find(c=>
            c.querySelector('.company').innerText === companyName
        );
        if(jobCard){
            const clone = jobCard.cloneNode(true);

          
            const status = clone.querySelector('.status').innerText;
            const btnDiv = clone.querySelector('.flex.gap-3.mt-2');
            const interviewBtn = btnDiv.querySelector('.interview-btn');
            const rejectedBtn = btnDiv.querySelector('.rejected-btn');

            if(status === 'Interview'){
                interviewBtn.classList.add('bg-green-500','text-white');
                rejectedBtn.classList.add('bg-red-50','text-red-600');
            } else if(status === 'Rejected'){
                rejectedBtn.classList.add('bg-red-500','text-white');
                interviewBtn.classList.add('bg-green-50','text-green-600');
            }

            filteredSection.appendChild(clone);
        }
    });
}


document.body.addEventListener('click', function(e){
    const card = e.target.closest('.job-card');
    if(!card) return;

    const companyName = card.querySelector('.company').innerText;
    const btnDiv = card.querySelector('.flex.gap-3.mt-2');
    const interviewBtn = btnDiv.querySelector('.interview-btn');
    const rejectedBtn = btnDiv.querySelector('.rejected-btn');

   
    if(e.target.closest('.delete-btn')){
        card.remove();
        interviewList = interviewList.filter(name => name !== companyName);
        rejectedList = rejectedList.filter(name => name !== companyName);
        if(currentTab !== 'all') renderFiltered(currentTab);
        updateCounts();
        return;
    }

    
    if(e.target.classList.contains('interview-btn')){
        card.querySelector('.status').innerText = 'Interview';

        
        interviewBtn.classList.remove('bg-green-50','text-green-600');
        interviewBtn.classList.add('bg-green-500','text-white');
        rejectedBtn.classList.remove('bg-red-500','text-white');
        rejectedBtn.classList.add('bg-red-50','text-red-600');

        
        if(!interviewList.includes(companyName)) interviewList.push(companyName);
        rejectedList = rejectedList.filter(name => name !== companyName);
    }

    
    if(e.target.classList.contains('rejected-btn')){
        card.querySelector('.status').innerText = 'Rejected';

        
        rejectedBtn.classList.remove('bg-red-50','text-red-600');
        rejectedBtn.classList.add('bg-red-500','text-white');
        interviewBtn.classList.remove('bg-green-500','text-white');
        interviewBtn.classList.add('bg-green-50','text-green-600');

       
        if(!rejectedList.includes(companyName)) rejectedList.push(companyName);
        interviewList = interviewList.filter(name => name !== companyName);
    }

    
    if(currentTab !== 'all') renderFiltered(currentTab);

    updateCounts();
});


updateCounts();