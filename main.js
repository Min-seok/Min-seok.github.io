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
    if(tabId === 'tab-strategy' || tabId === 'tab-marketing' || tabId === 'tab-growth') {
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
                strategyTab.classList.add("trigger-anim");
                observer.unobserve(entry.target); // 한 번만 실행되도록 관찰 해제
            }
        });
    }, { threshold: 0.3 });

    if (strategyTab) {
        observer.observe(strategyTab);
    }

    // 문제 정의 섹션의 도넛 차트: 스크롤로 30% 노출되면 1회 재생
    const problemStatRow = document.querySelector(".problem-stat-row");

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                problemStatRow.classList.add("trigger-stat-anim");
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    if (problemStatRow) {
        statObserver.observe(problemStatRow);
    }


    const menuToggle = document.querySelector('.menu-toggle-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-item, .cta-btn');

    // 삼선 버튼 클릭 시 active 클래스 토글 (메뉴 열기/닫기)
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 기존 네비게이션 메뉴(회사소개, 서비스 등) 선택 시 자동으로 드롭다운 창을 닫아주며 해당 위치로 스크롤 이동
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 메뉴 바깥 화면을 터치해도 자연스럽게 닫히도록 UX 보완
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    const scrollElements = document.querySelectorAll(".scroll-anim");

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // 화면의 15% 이상 노출되었을 때 서서히 가동
                entry.target.classList.add("visible");
                scrollObserver.unobserve(entry.target); // 최초 1회 발동 후 관찰 해제
            }
        });
    }, {
        threshold: 0.15, // 모바일 환경에서도 누수가 없도록 최적 반응 지점 트리거
        rootMargin: "0px 0px -40px 0px" // 뷰포트 하단보다 살짝 먼저 인식하도록 보정
    });

    scrollElements.forEach((el) => {
        scrollObserver.observe(el);
    });
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('header'); // 또는 클래스명 .header
    if (window.scrollY > 10) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
