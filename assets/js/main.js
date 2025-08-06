(function ($) {
	"use strict";

    jQuery(document).ready(function($){

		

				
		         //===== Sticky Menu-Bar Start
		        $(window).on('scroll',function(event) {    
		            var scroll = $(window).scrollTop();
		             if (scroll < 100) {
		                 $(".header-bar-area").removeClass("sticky");
		             }else{
		                 $(".header-bar-area").addClass("sticky");
		             }
		         });
		        //===== Sticky Menu-Bar End


				// Owl-Carousel Plugin Active Start
				$(".product-slider").owlCarousel({
					items:3,
					nav:true,
					dot:false,
					loop:true,
					margin:15,
					autoplay:false,
					autoplayTimeout:3000,
					smartSpeed:1000,
					navText: ["<i class='fal fa-long-arrow-left'></i>", "<i class='fal fa-long-arrow-right'></i>"],
					responsiveClass:true,
					responsive : {
						// breakpoint from 0 up
						0 : {
							items:1,
						},
						// breakpoint from 480 up
						480 : {
							items:1,
						},
						// breakpoint from 768 up
						768 : {
							items:2,
						},
						992 : {
							items:3,
						}
					}

				});
				// Owl-Carousel Plugin Active End


				// Owl-Carousel Plugin Active Start
				$(".tranding-slider").owlCarousel({
					items:4,
					nav:true,
					dot:false,
					loop:true,
					margin:5,
					autoplay:false,
					autoplayTimeout:3000,
					smartSpeed:1000,
					navText: ["<i class='fal fa-long-arrow-left'></i>", "<i class='fal fa-long-arrow-right'></i>"],
					responsiveClass:true,
					responsive : {
						// breakpoint from 0 up
						0 : {
							items:1,
						},
						// breakpoint from 480 up
						480 : {
							items:1,
						},
						// breakpoint from 768 up
						768 : {
							items:2,
						},
						992 : {
							items:3,
						},
						1200 : {
							items:4,
						}
					}

				});
				// Owl-Carousel Plugin Active End


				// Owl-Carousel Plugin Active Start
				$(".similar-product").owlCarousel({
					items:4,
					nav:true,
					dot:false,
					loop:true,
					margin:0,
					autoplay:false,
					autoplayTimeout:3000,
					smartSpeed:1000,
					navText: ["<i class='fal fa-long-arrow-left'></i>", "<i class='fal fa-long-arrow-right'></i>"],
					responsiveClass:true,
					responsive : {
						// breakpoint from 0 up
						0 : {
							items:1,
						},
						// breakpoint from 480 up
						480 : {
							items:1,
						},
						// breakpoint from 768 up
						768 : {
							items:2,
						},
						992 : {
							items:3,
						},
						1200 : {
							items:4,
						}
					}

				});
				// Owl-Carousel Plugin Active End


				// Owl-Carousel Plugin Active Start
				$(".saleOf_sldier").owlCarousel({
					items:1,
					nav:true,
					dot:false,
					loop:true,
					margin:5,
					autoplay:false,
					autoplayTimeout:3000,
					smartSpeed:1000,
					navText: ["<i class='fal fa-long-arrow-left'></i>", "<i class='fal fa-long-arrow-right'></i>"],
				

				});
				// Owl-Carousel Plugin Active End

				// Owl-Carousel Plugin Active Start
				$(".manufacturer-wrapper").owlCarousel({
					items:6,
					nav:false,
					dot:false,
					loop:true,
					margin:20,
					autoplay:true,
					autoplayTimeout:3000,
					smartSpeed:1000,
					responsiveClass:true,
					responsive : {
						// breakpoint from 0 up
						0 : {
							items:2,
						},
						// breakpoint from 480 up
						480 : {
							items:3,
						},
						// breakpoint from 768 up
						768 : {
							items:4,
						},
						992 : {
							items:6,
						}
					}

				});
				// Owl-Carousel Plugin Active End

			

				// Nice_select Plugin Active Start
				$(document).ready(function() {
				$('select').niceSelect();
				});
			// Nice_select Plugin Active End
				

			$(document).ready(function(){ 
				$('.tab-a').click(function(){  
				$(".tab").removeClass('tab-active');
				$(".tab[data-id='"+$(this).attr('data-id')+"']").addClass("tab-active");
				$(".tab-a").removeClass('active-a');
				$(this).parent().find(".tab-a").addClass('active-a');
				});
			});
			
			$(".method").click(function(event){  
				$(this).toggleClass('active').siblings().removeClass('active'); 
			});  
			$(".payment").click(function(event){  
				$(this).toggleClass('active').siblings().removeClass('active'); 
			});  
			$(".layout_grid button").click(function(event){  
				$(this).toggleClass('active').siblings().removeClass('active'); 
			});  
			$(".bargrid button").click(function(event){  
				$(this).toggleClass('active').siblings().removeClass('active'); 
			});  

			$(".menu_trigger").click(function(){
				$(".slideMenu, .overlay").addClass("active");
			  });
			$(".close_x, .overlay").click(function(){
				$(".slideMenu, .overlay").removeClass("active");
			  });
					
			  $('.slideMenu > ul > li.expanded > a, .specification-infoo>ul>li.expanded>a').click(function(j) {
				var dropDown = $(this).closest('.expanded').find('ul');
				   $('.expanded ul').slideUp();
			   
				dropDown.stop(false, false).slideToggle();
				j.preventDefault();
			  });


			  $(".widget_1 h4").click(function(){
				$(".item_1").toggleClass("active");
			  });
			  $(".widget_2 h4").click(function(){
				$(".item_2").toggleClass("active");
			  });
			  $(".widget_3 h4").click(function(){
				$(".item_3").toggleClass("active");
			  });
			  $(".widget_4 h4").click(function(){
				$(".item_4").toggleClass("active");
			  });
			  $(".Cart_open").click(function(){
				$(".card-dropdown, .overlay").toggleClass("active");
			  });
			 
			  $(".overlay").click(function(){
				$(".card-dropdown, .overlay").removeClass("active");
			  });
			 
			  $(".filter_trigger").click(function(){
				$(".slidebar").addClass("active");
			  });
			 
			  $(".filter_x").click(function(){
				$(".slidebar").removeClass("active");
			  });
			  $(".list_grid").click(function(){
				$(".result_product").addClass("list_view");
			  });
			  $(".table_gird").click(function(){
				$(".result_product").removeClass("list_view");
			  });
			  

			  $(".search_res").click(function(){
				$(".search_responsive, .overlay").toggleClass("active");
			  });
			  $(".search_bar button, .overlay").click(function(){
				$(".search_responsive, .overlay").removeClass("active");
			  });




	});



    jQuery(window).load(function(){
		$('input[type="number"]').niceNumber();
		(function(){
			var d = document,
				tabs = d.querySelector('.tabs'),
				tab = d.querySelectorAll('li'),
				contents = d.querySelectorAll('.content');
			tabs.addEventListener('click', function(e) {
				if (e.target && e.target.nodeName === 'LI') {
				  // change tabs
				  for (var i = 0; i < tab.length; i++) {
					tab[i].classList.remove('active');
				  }
				  e.target.classList.toggle('active');
		  
		  
				  // change content
				  for (i = 0; i < contents.length; i++) {
					contents[i].classList.remove('active');
				  }
				  
				  var tabId = '#' + e.target.dataset.tabId;
		   d.querySelector(tabId).classList.toggle('active'); 
				}  
			});
		  })();
		


		 

    });


}(jQuery));	