AOS.init();

$(document).ready(function(){
    $('.banner-owl').owlCarousel({
        loop:true,
        dots:false,
        nav:true,
        autoplay:true,
        responsive:{
            0:{
                items:1
            },
            481:{
                items:1
            },
            1000:{
                items:1
            }
        }
    })
        $('.client-owl').owlCarousel({
        loop:true,
        dots:false,
        nav:false,
        autoplay:true,
        responsive:{
            0:{
                items:2
            },
            481:{
                items:2
            },
             600:{
                items:3
            },
            1000:{
                items:6
            }
        }
    })
    });
$(document).ready(function(){
  $(".toggle-menu").click(function(){
     $(".main-menu").addClass("menu-active");
  });
   $(".close-menu").click(function(){
     $(".main-menu").removeClass("menu-active");
  });

  $(".main-nav li").each(function(){
    $(".subopener").click(function(){
    $(this).parent().toggleClass('active-menu').siblings().removeClass('active-menu');
    });

    $(".sidebar a").click(function(){
        $(".sidebar a").removeClass('active');
        $(this).addClass('active');
});
  });
});
/********pop up img */
lightbox.option({
    'resizeDuration': 200,
    'wrapAround': true
  })