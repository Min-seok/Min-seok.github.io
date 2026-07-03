function openServiceTab(evt, tabId) {
    var i, tabcontent, tablinks;

    // 모든 탭 콘텐츠 숨기기 및 기존 애니메이션 클래스 제거
    tabcontent = document.getElementsByClassName("services-tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].classList.remove("active");
        tabcontent[i].classList.remove("trigger-anim"); // 탭 애니메이션 리셋용
    }
    
    // 모든 탭 버튼 비활성화
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }
    
    // 선택된 탭 활성화
    const activeTab = document.getElementById(tabId);
    activeTab.classList.add("active");
    evt.currentTarget.classList.add("active");
    
    // 2번, 3번 탭을 "클릭했을 때만" 즉시 동적 애니메이션 클래스 부여
    if(tabId === 'tab-marketing' || tabId === 'tab-growth') {
        setTimeout(() => {
            activeTab.classList.add("trigger-anim");
        }, 50);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const strategyTab = document.getElementById("tab-strategy");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // 스크롤을 내리다가 1번 탭이 화면에 30% 이상 노출되면 발동
            if (entry.isIntersecting) {
                strategyTab.classList.add("trigger-scroll-anim");
                observer.unobserve(entry.target); // 한 번만 실행되도록 관찰 해제
            }
        });
    }, { threshold: 0.3 });

    if (strategyTab) {
        observer.observe(strategyTab);
    }
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('header'); // 또는 클래스명 .header
    if (window.scrollY > 10) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


//색상테마변경
const toggleBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = toggleBtn.querySelector('.theme-icon');
    const themeText = toggleBtn.querySelector('.theme-text');
    
    // 사용자가 이전에 선택한 테마가 있다면 기억해서 적용 (기본값은 다크 모드)
    const currentTheme = localStorage.getItem('weave-theme') || 'dark';
    if (currentTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.textContent = '🌙';
        themeText.textContent = '다크 모드';
    }

    // 버튼 클릭 시 테마 토글 및 텍스트/아이콘 실시간 변경
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        let theme = 'dark';
        if (document.body.classList.contains('light-mode')) {
            theme = 'light';
            themeIcon.textContent = '🌙';
            themeText.textContent = '다크 모드';
        } else {
            themeIcon.textContent = '☀️';
            themeText.textContent = '화이트 모드';
        }
        
        // 브라우저 저장소에 테마 세팅 기록 (새로고침해도 유지됨)
        localStorage.setItem('weave-theme', theme);
    });
