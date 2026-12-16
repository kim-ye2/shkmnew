// pub.js
$(function(){



    // 헤더 메뉴 hover
    $("#menu").mouseover(function(){
        $("#header").addClass("up");
    }).mouseleave(function(){
        $("#header").removeClass("up");
    });

    // 스크롤 시 header bg
    $(window).on('scroll', function(){
        $('#header').toggleClass('bg', $(window).scrollTop() > 0);
    }).trigger('scroll');


    // 모바일 메뉴 열기
    var scrollPos = 0;
    $('.menuBtn.mo').on('click', function(e){
        e.preventDefault();
        scrollPos = $(window).scrollTop();
        $('#menuArea').stop().fadeIn(300, function(){
            $('.menuList').css('right', '0');
        });
    });


    // 모바일 메뉴 닫기
    $('.btnMenu_mClose').on('click', function(){
        $('.menuList').css('right', '-100%');
        setTimeout(function(){
            $('#menuArea').fadeOut(200);
            $('html, body').css('overflow', '');
            $('body').css({ 'position': '', 'top': '', 'width': '' });
            $(window).scrollTop(scrollPos);
        }, 400);
    });


    // 대메뉴 아코디언
    $('.menuList .list > li > a.dropdown-toggle').on('click', function(e){
        e.preventDefault();
        var $sMenu = $(this).next('.sMenu');
        if($sMenu.is(':visible')){
            $sMenu.slideUp(300);
            $(this).removeClass('active');
        } else {
            $('.menuList .sMenu').not($sMenu).slideUp(300);
            $('.menuList .list > li > a.dropdown-toggle').not(this).removeClass('active');
            $sMenu.slideUp(0).slideDown(300);
            $(this).addClass('active');
        }
    });


    // 메인 - 클리닉 소개 슬라이드 + 탭 연동
    if($('.clinic_slide').length){
        var $clinic = $('.clinic_slide');
        var $clinicTab = $('.section03 .clinic_tab li');

        $clinic.slick({
            centerMode: true,
            centerPadding: '0px',
            variableWidth: true,
            slidesToShow: 1,
            infinite: true,
            speed: 600,
            dots: false,
            arrows: true,
            autoplay: false
        });

        $clinic.on('beforeChange', function(event, slick, currentSlide, nextSlide){
            $clinicTab.removeClass('on').eq(nextSlide).addClass('on');
        });

        $clinicTab.find('a').on('click', function(e){
            e.preventDefault();
            $clinic.slick('slickGoTo', $(this).parent().index());
        });
    }


    // 메인 - 의료진 소개 슬라이드
    if($('.doctor_slide').length){
        $('.doctor_slide').slick({
            variableWidth: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            speed: 600,
            dots: false,
            arrows: true,
            prevArrow: $('.section04 .doctor_arrows .prev'),
            nextArrow: $('.section04 .doctor_arrows .next'),
            autoplay: true,
            autoplaySpeed: 4000,
            pauseOnHover: true
        });
    }


    // 슬라이더 적용 후 AOS 위치 재계산 (슬라이더 적용 전 높이로 계산되는 문제 방지)
    if(typeof AOS !== 'undefined'){ AOS.refresh(); }
    $(window).on('load', function(){
        if(typeof AOS !== 'undefined'){ AOS.refresh(); }
    });



});
