;(function($, window, document, undefined) {
	var $win = $(window);
	var $doc = $(document);

	$doc.ready(function() {
		$('.btn-menu').on('click', function(event){
			event.preventDefault;

			$('.nav, .nav-utilities').toggleClass('active');
		});

		$('.nav > ul > li > a').on('click', function(e){
			var $dropdown = $(this).next('.dropdown');
			e.preventDefault();
			if ($dropdown.length) {
		   		$dropdown.animate({ height:'toggle', opacity:1 }, 250);
			}
		});

		$('.nav > ul > li > a').on('click mouseenter', function(e){
			var $dropdown = $(this).next('.dropdown');
			if ($dropdown.length) {
				$(this).css('padding-bottom', '57px');
			}
		});

		$('.link-scroll').on('click', function(event) {
			event.preventDefault();

			var href = $(this).attr('href');

			$('html, body').animate({
				scrollTop: $(href).offset().top
			});
		});

		// Video popup

		$('.js-popup').magnificPopup({
			type: 'iframe',
			mainClass: 'mfp-fade',
			removalDelay: 400,
			preloader: false,
			fixedContentPos: false
		});
	});

})(jQuery, window, document);
