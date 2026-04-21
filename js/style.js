//문서 로드 후 최초 호출 2018-02-11 생성
var Shoptory = (function(Shoptory, $, undefined){    
    Shoptory.init = function(){ //외부 노출 함수 public
        gnbDepth02(); //gnb 상품 메뉴
		setTimeout(function(){
			if(!$(".tnb_wrap.menu05").length){
				$(".tnb_wrap").scrollContents();//상품 메뉴 스크롤
			}
		},100);
        termsAllCheck();//체크박스 전체 선택
        Resize(); //resize
        SideMenu(); //sidemenu
        inputValue(); //인풋창 value값 reset
        inputFocus(); //인풋창 focus
        indexSlide(); //index 비쥬얼 슬라이드
        detaileSlide(); //상품상세 비쥬얼 슬라이드
        accordMenu(); //아코디언메뉴
        tabActive(); //탭활성화
        countItem(); //상품 + -
        timeSelect(); //시간선택
        bankSelect(); //은행선택
        tabGuide(); //탭
        customerTab(); //고객센터탭
        orderTab(); //주문/배달내역조회 탭
        orderSlide(); //구매내역 상세 슬라이드
        deliverySlide(); //배달지원 전체 매장 보기 
        payRdoTab(); //일반결제 탭
		modalPop();//모달팝업
		loaded();
		$(".dimmed").css("display","none");//페이지 로드될떄 동적으로 생성된 dimmed none처리
		$("body").css("overflow-y","auto");//페이지 로드될떄 body overflow-y 초기값으로 처리
    };
    
    return Shoptory; //리턴을 해야함 
})(window.Shoptory || {},jQuery); //객체 없으면 생성

//카운트다운
function countdown( elementName, minutes, seconds, callback ){
    var element, endTime, hours, mins, msLeft, time;

    function twoDigits( n ){
        return (n <= 9 ? "0" + n : n);
    }

    function updateTimer(){
        msLeft = endTime - (+new Date);
        if ( msLeft < 1000 ) {
            callback();
        } else {
            time = new Date( msLeft );
            hours = time.getUTCHours();
            mins = time.getUTCMinutes();
            element.innerHTML = (hours ? hours + ':' + twoDigits( mins ) : mins) + ':' + twoDigits( time.getUTCSeconds() );
            setTimeout( updateTimer, time.getUTCMilliseconds() + 500 );
        }
    }

    element = $(elementName)[0];
    endTime = (+new Date) + 1000 * (60*minutes + seconds) + 500;
    updateTimer();
}

var myScroll;
function loaded () {
	$('.iscoll').each(function(){
		myScroll = new IScroll('.iscoll', {
			click: true, 
			scrollbars: true,
			mouseWheel: true 
		});
	});
} //iscroll

$(document).ready(function(){
	Shoptory.init();
});

function countItem(){
	$('.count_bx').each(function(){
		var $that = $(this);
		//+
		$that.find('.btn_minus').click(function(){
			var x = parseInt($that.find('.num').val()) + 1;
			$that.find('.num').val(x)
			$that.find('.count').text(x);
			return false;
		});
		//-
		$that.find('.btn_plus').click(function(){
			var x = parseInt($that.find('.num').val()) - 1;
			if(x < 0) return false;
			$that.find('.num').val(x)
			$that.find('.count').text(x);
			return false;
		});
	});
}//상품 + -

function payRdoTab(){
	var rdoType = $(".rdo_pay_lst > li .i_radio");
	var radioCont = $(".rdo_pay_tab .rdo_tab_cont > .tab_cont");
	rdoType.click(function(){
		radioCont.hide();
		radioCont.eq($(".rdo_pay_lst .i_radio").index(this)).show();
	});
}//일반결제 탭


Shoptory.modal = function(id){
	var temp = $(id);
	var layer = temp.find('.pop_layer');
	
	function layer_open(){
		$(".pop_layer").css("display","block");
		temp.fadeIn();
		layer.css({marginTop:layer.outerHeight()/2 * -1});
		$("html").bind('touchmove', function(e){e.preventDefault()});//스크롤막기
		$("body").css("overflow-y","hidden");
	}
	function layer_close(){
		temp.fadeOut();
		$("html").unbind('touchmove'); //스크롤 막기 해제
		$("body").css("overflow-y","auto");
	}
	
	if(!temp.hasClass('modal-loaded')){
		temp.addClass('modal-loaded');
		$('[data-modal-target="'+id+'"]').on('click',layer_open);
		$(id+' .pop_close,'+id+' .btn_pop,'+id+' .bg,'+id+' .add_lnk').on('click',layer_close);
	}
	
	return {
		show : layer_open,
		hide : layer_close
	}
}

function modalPop(){
	$('[data-modal-target]').each(function(){
		Shoptory.modal($(this).attr('data-modal-target'));
	});
}
/*
function modalPop(){
	$(".btn_modal").click(function(){

		// 해당 버튼의 아이디값을 가져와서
		// 마지막 숫자만 걸러낸다
		// layer_open_1 -> 1
		// layer_open_2 -> 2
		// 그리고 그 인덱스 값을 layer_open 함수에 넣어주고
		// layer_open 함수에서는 해당되는 인덱스의 팝업만 띄운다
		var sId = $(this).attr("#data-id"); // layer_open_1 or layer_open_2
		// substr(시작되는 위치, 가져올 문자 수)
		var sIndex = sId.substr(sId.length-1, 1);
		layer_open(sIndex);
		$("html").bind('touchmove', function(e){e.preventDefault()});//스크롤막기
		$("body").css("overflow-y","hidden");
		$(".pop_layer").css("display","block");
		return false;
	});
	$('.layer .bg').click(function(){
		$(this).closest('.layer').fadeOut();
		$("html").unbind('touchmove'); //스크롤 막기 해제
		$("body").css("overflow-y","auto");
	});
	$('.layer .pop_close, .layer .btn_pop, .layer .bg, .layer .add_lnk').click(function(){
		$(this).closest('.layer').fadeOut();
		$("html").unbind('touchmove'); //스크롤 막기 해제
		$("body").css("overflow-y","auto");
	});

	function layer_open(index){
		$('#popup_'+index).fadeIn();
		var temp = $('#layer' + index);
		if (temp.outerHeight() < $(document).height() ) temp.css('margin-top', '-'+temp.outerHeight()/2+'px');
		else temp.css('top', '0px');
		if (temp.outerWidth() < $(document).width() ) temp.css('margin-left', '-'+temp.outerWidth()/2+'px');
		else temp.css('left', '0px');
	}
}//모달팝업
*/
function orderSlide(){
	$('.pay_slide_bx > .btn_view').each(function(){
		$(this).click(function(){
			if($(this).parent(".pay_slide_bx").hasClass('on')){
				$(this).parent(".pay_slide_bx").removeClass('on');
				$(this).siblings(".slide_view").slideUp("fast");
				$(this).find(".txt").text("자세히보기");
			}else{
				$(this).parent(".pay_slide_bx").addClass('on');
				$(this).siblings(".slide_view").slideDown("fast");
				$(this).find(".txt").text("접기");
			}
		});
	});
}//구매내역 상세 슬라이드

function deliverySlide(){
	$('.delevery_slide_bx > .btn_view').each(function(){
		$(this).click(function(){
			if($(this).parent(".delevery_slide_bx").hasClass('on')){
				$(this).parent(".delevery_slide_bx").removeClass('on');
				$(this).siblings(".slide_view").slideUp("fast");
			}else{
				$(this).parent(".delevery_slide_bx").addClass('on');
				$(this).siblings(".slide_view").slideDown("fast");
			}
		});
	});
}//배달지원 전체 매장 보기


function timeSelect(){
	$('.rdo_time_lst > li .active').click(function (){
		$('.rdo_time_lst > li').find(".active").removeClass("on");
		$(this).addClass("on");
	});
}//시간선택 선택

function tabGuide(){
	 $(".tab_content").hide();
		$(".tab_content:first").show();

		$("ul.tabs li").click(function () {
			$("ul.tabs li").removeClass("active");
			$(this).addClass("active");
			$(".tab_content").hide()
			var activeTab = $(this).attr("rel");
			$("#" + activeTab).fadeIn()
		});
}//탭

function bankSelect(){
	$('.bank_rdo_lst > li .bank_txt').click(function (){
		$('.bank_rdo_lst > li').find(".bank_txt").removeClass("on");
		$(this).addClass("on");
	});
}//은행 선택

function customerTab(){
	$('.custom_tab > li a').click(function (){
		$('.custom_tab > li').find("a").removeClass("on");
		$(this).addClass("on");
	});
}//고객센터 탭


function orderTab(){
	$('.order_tab_lst > li a').click(function (){
		$('.order_tab_lst').find("li").removeClass("on");
		$(this).parents("li").addClass("on");
	});
} //주문/배달내역조회 탭

function gnbDepth02(){
	var w450 = 450;
	var init = function(){
		if($(this).width() <= w450){
				$(".tnb_wrap").addClass("w450");
				$(".tnb_wrap").removeClass("w451");
		}else if($(this).width() > w450){
			$(".tnb_wrap").removeClass("w450");
			$(".tnb_wrap").addClass("w451");
		}
	}
	$(window).resize(init);
	init();

}//gnb 상품 메뉴

function indexSlide(){
	$('.visual_slide .slider').slick({
		dots: true,
		infinite: true,
		autoplay: true,	
		autoplaySpeed:3000,
		arrows:false
	});
}//index 비쥬얼 슬라이드

function detaileSlide(){
	$('.detail_slide .slider').slick({
		dots: true,
		infinite: true,
		autoplay: true,	
		autoplaySpeed:3000,
		arrows:false
	});
	var $pagingDot = $('.prd_view_top .detail_slide .slick-dots');
	var $pagingLeft = $pagingDot.outerWidth()/2;
	var $pagingLst = $pagingDot.css('left','50%').css("margin-left",-$pagingLeft);
	$pagingDot.css('left','50%').css("margin-left",-$pagingLeft);
}//상품상세 비쥬얼 슬라이드

function tabActive(){
	$(".tab_lst .tab_bx > a").click(function (){
		$('.tab_lst .tab_bx').find("a").removeClass("on");
		$(this).addClass("on");
	});
}//탭활성화

function termsAllCheck(){
	var AllCheck = $(".all_check_bx");

	var ListCheck = $(".check_bx");
	AllCheck.click(function(){ 
		if(AllCheck.prop("checked")) { 
			ListCheck.prop("checked",true); 
		} else { 
			ListCheck.prop("checked",false); 
		} 
		
	})
}//이용약관 전체동의 체크박스 선택

function Resize(){
	$(".side_scr").css('height' ,  $(window).height() - 0 ); 
	$(".inquiry_cont").css('height' ,  $(window).height() - 97 ); 
	$(".view_lst_cont").css('height' ,  $(window).height() - 133 ); 
	$(".delevery_cont").css('height' ,  $(window).height() - 56 ); 
	$(".search_result_prd .prd_lst .prd_lnk .info_rgt .info_bx .prd_tit").css('width' ,  $(window).width() - 128 ); 
	$(window).resize(function() {
		$(".side_scr").css('height' ,  $(window).height() - 0 ); 
		$(".inquiry_cont").css('height' ,  $(window).height() - 97 ); 
		$(".view_lst_cont").css('height' ,  $(window).height() - 133 ); 
		$(".delevery_cont").css('height' ,  $(window).height() - 56 ); 
		$(".search_result_prd .prd_lst .prd_lnk .info_rgt .info_bx .prd_tit").css('width' ,  $(window).width() - 128 ); 
	});
}//해당도에 따라 높이값 변경

function inputValue(){
	var inputWrap = $(".input_type");
	var inputForm = inputWrap.find("input");
	var resutBtn = inputWrap.find(".reset_input");
	inputWrap.keydown(function(e) {
        $(this).closest(".input_type").find(".reset_input").css("display","block");
    });
	resutBtn.mousedown(function() {
		$(this).css("display","none");
		$(this).closest(".input_type").find("input").val("");
		$(this).closest(".input_type").find("input").focus();
	});
	inputForm.focusout(function() {
		$(this).closest(".input_type").find(".reset_input").css("display","none");
	}); // 일반 글쓰기 인풋 폼

	var inputWrap01 = $(".top_srh_bx");
	var inputType = $(".top_srh_input");
	var resutBtn01 = inputWrap01.find(".reset_input");
	inputType.keydown(function(e) {
        $(this).closest(".top_srh_bx").find(".reset_input").css("display","block");
    });
	resutBtn01.mousedown(function() {
		$(this).css("display","none");
		$(this).closest(".top_srh_bx").find("input").val("");
		$(this).closest(".top_srh_bx").find("input").focus();
	});
	inputType.focusout(function() {
		$(this).closest(".input_type").find(".reset_input").css("display","none");
	}); // 검색영역 인풋 폼
}//인풋창 value값 reset

function inputFocus(){
	var inputWrap = $(".input_type");
	var inputForm = $(".input_type").find("input");
	
	inputForm.focus(function() {
        $(this).closest(".input_type").addClass("form_focus");
    });
	inputForm.focusout(function() {
        $(this).closest(".input_type").removeClass("form_focus");
    });

	var selecttWrap = $(".select_type");
	var selectForm = $(".select_type").find("select");
	
	selectForm.focus(function() {
        $(this).closest(".select_type").addClass("form_focus");
    });
	selectForm.focusout(function() {
        $(this).closest(".select_type").removeClass("form_focus");
    });

	var textaWrap = $(".textarea_type");
	var textaForm = $(".textarea_type").find("textarea");
	
	textaForm.focus(function() {
        $(this).closest(".textarea_type").addClass("form_focus");
    });
	textaForm.focusout(function() {
        $(this).closest(".textarea_type").removeClass("form_focus");
    });
}//인풋창 focus

function SideMenu(){
   var sideW = $(window).width();
   var sideBox = $(window).width();
   var sideWap = $(".side_wrap");
   var sideWap01 = $(".side_slide_cont");
   var openBtn = $(".btn_sidemenu");
   var closeBtn = $(".side_slide_cont .bg");
   var Body = $("body");
   var sideLink = $(".side_slide_cont a");
   sideWap01.css("left",- sideW - 20);
   closeBtn.css("left",- sideW - 20);
  
   
	$(window).resize(function(){
		var sideW = $(window).width();
		var sideBox = $(window).width();
		var sideWap = $(".side_wrap");
		var sideWap01 = $(".side_slide_cont");
		var openBtn = $(".btn_sidemenu");
		var closeBtn = $(".side_slide_cont .bg");
		var Body = $("body");
		sideWap01.css("left",- sideW - 20);
		closeBtn.css("left",- sideW - 20);
	});

	openBtn.click(
		function() {
			sideWap01.stop().animate(
				{left:0},30, function(){
				   $("html").bind('touchmove', function(e){e.preventDefault()});//스크롤막기
				   $("body").css("overflow-y","hidden");
				   $(".wrap").css("overflow-y","hidden");
				   $("body").addClass("confixed");
				}
			);
			closeBtn.stop().animate(
				{left:0},30, function(){
				   $("html").bind('touchmove', function(e){e.preventDefault()});//스크롤막기
				   $("body").css("overflow-y","hidden");
				   $(".wrap").css("overflow-y","hidden");
				   $("body").addClass("confixed");
				}
			);
		}

	);

	closeBtn.click(
		function() {
			sideWap01.stop().animate(
				{left:-sideW - 20 },30, function(){
				   $("html").unbind('touchmove'); //스크롤 막기 해제
				   $("body").css("overflow-y","auto");
				   $(".wrap").css("overflow-y","auto");
				   $("body").removeClass("confixed");
				}
			);
			closeBtn.stop().animate(
				{left:-sideW - 20 },30, function(){
				   $("html").unbind('touchmove'); //스크롤 막기 해제
				   $("body").css("overflow-y","auto");
				   $(".wrap").css("overflow-y","auto");
				  $("body").removeClass("confixed");
				}
			);
		}
	);

	sideLink.click(
		function() {
			sideWap01.stop().animate(
				{left:-sideW - 20 },30, function(){
				   $("html").unbind('touchmove'); //스크롤 막기 해제
				   $("body").css("overflow-y","auto");
				   $(".wrap").css("overflow-y","auto");
				   $("body").removeClass("confixed");
				}
			);
			closeBtn.stop().animate(
				{left:-sideW - 20 },30, function(){
				   $("html").unbind('touchmove'); //스크롤 막기 해제
				   $("body").css("overflow-y","auto");
				   $(".wrap").css("overflow-y","auto");
				  $("body").removeClass("confixed");
				}
			);
		}
	);
}//사이드메뉴

function accordMenu(){
	var accM01 = $(".accord_menu > li");
	accM01.find('a').click(function() {
		var accM02  = $(this).siblings(".depth02_bx");
		if(accM02.is(":visible")){
			accM02.stop().slideUp(50,function(){
				$('body, html').stop().animate({ scrollTop: $(this).offset().top - 108}, 50);
			});
			$(this).parent().removeClass("on");
		} else {
			$(".accord_menu .depth02_bx").stop().slideUp(50);
			accM02.stop().slideDown(50,function(){
				$('body, html').stop().animate({ scrollTop: $(this).offset().top - 108}, 50);
			});
			accM01.removeClass("on");
			$(this).parent().addClass("on");
		}
		return false;
	});
}//아코디언메뉴




function layerUI(el){
	var ly = $(el);
	var dimmed = $('.dimmed');
	if(!dimmed.length){
		$('body').append('<div class="dimmed"/>');
		dimmed = $('.dimmed');
	}
	var setPos = function(){
		var top, left;
		top = $(window).height() < ly.outerHeight() ? "0" : ($(window).height() - ly.outerHeight()) / 2;
		top += $(window).scrollTop();
		top = top > 0 ? top : 0;
		top -= 57;
		left = $(window).scrollLeft() + (($(window).width() - ly.outerWidth()) /2)
		ly.css({
			top: top + "px",
			left: left + "px"
		});
	}
	
	var show = function(){
		ly.fadeIn(200);
		dimmed.fadeIn(100);
		setPos();
		setTimeout(function(){
			setPos();
		},10);
	}
	
	var hide = function(){
		ly.fadeOut(200);
		dimmed.fadeOut(100);
	}
	
	
	
	$(window).resize(setPos);
	
	return {
		show,
		hide
	}
}
//모달팝업


(function($) {
	var methods = {
		init: function(options) {
			var opts = $.extend({}, $.fn.scrollContents.defaults, options);

			return this.each(function() {
				$.extend(this, scrollContents);
				var tab = this;
				var tab_list = $(this).find('.scroll');
				var tab_btn_prev = $(this).find('.btn-prev');
				var tab_btn_next = $(this).find('.btn-next');
				var tabScrollEl;

				this.resizeScroll($(this), tab_list);
				tabScrollEl = new IScroll(tab, { scrollX: true, scrollY: false, mouseWheel: true, scrollbars: false, preventDefault: false, eventPassthrough: true});

				tabScrollEl.scrollToElement("div.on",100);

				$(window).resize(function(){
					tab.resizeScroll($(this), tab_list);
					tabScrollEl.scrollToElement("div.on",100);
				});

				tab_btn_prev.bind('click',function(ev){
					ev.preventDefault();
					tabScrollEl.scrollToElement("div:first-child",100);
				});

				tab_btn_next.bind('click',function(ev){
					ev.preventDefault();
					tabScrollEl.scrollToElement("div:last-child",100);
					//tabScrollEl.scrollToPage('next');
				});
			});
		}
	};
	var scrollContents = {
		resizeScroll: function(obj1, obj2) {
			var list_width = 0;
			obj2.find('>div').each(function(){
				list_width += $(this).outerWidth(true);
				//console.log(list_width);
			});
			obj2.css({'width':list_width+4});

			if(obj2.outerWidth()>obj1.outerWidth()) obj1.addClass('on');
			else obj1.removeClass('on');
		}
	};
	$.fn.scrollContents = function(method){
		if ( methods[method] ) {
			return methods[method].apply( this, Array.prototype.slice.call( arguments, 1 ));
		} else if ( typeof method === 'object' || ! method ) {
			return methods.init.apply( this, arguments );
		} else {
			$.error( 'Method ' +  method + ' does not exist on jQuery' );
		}
	};
	$.fn.scrollContents.defaults = {
	};
})(jQuery);//iscroll