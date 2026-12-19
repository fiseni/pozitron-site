document.addEventListener('DOMContentLoaded', function() {
    particleground(document.getElementById('particles'), {
        dotColor: '#0047a3',
        lineColor: '#0047a3',
        parallaxMultiplier: 9,
        particleRadius: 8,
        proximity: 150,
        density: 13000
    });
    var intro = document.getElementById('intro');
    intro.style.marginTop = -intro.offsetHeight / 2 + 'px';
}, false);
$(window).scroll(function() {
    var dw = $(window).width();
    if ($(this).scrollTop() > 130) {
        $('header').addClass("sticky");
    } else {
        $('header').removeClass("sticky");
    }
});
jQuery(document).ready(function($) {
    var theToggle = document.getElementById('toggle');

    function hasClass(elem, className) {
        return new RegExp(' ' + className + ' ').test(' ' + elem.className + ' ');
    }

    function addClass(elem, className) {
        if (!hasClass(elem, className)) {
            elem.className += ' ' + className;
        }
    }

    function removeClass(elem, className) {
        var newClass = ' ' + elem.className.replace(/[\t\r\n]/g, ' ') + ' ';
        if (hasClass(elem, className)) {
            while (newClass.indexOf(' ' + className + ' ') >= 0) {
                newClass = newClass.replace(' ' + className + ' ', ' ');
            }
            elem.className = newClass.replace(/^\s+|\s+$/g, '');
        }
    }

    function toggleClass(elem, className) {
        var newClass = ' ' + elem.className.replace(/[\t\r\n]/g, " ") + ' ';
        if (hasClass(elem, className)) {
            while (newClass.indexOf(" " + className + " ") >= 0) {
                newClass = newClass.replace(" " + className + " ", " ");
            }
            elem.className = newClass.replace(/^\s+|\s+$/g, '');
        } else {
            elem.className += ' ' + className;
        }
    }
    theToggle.onclick = function() {
        toggleClass(this, 'on');
        return false;
    }
	
    $(function() {
        var $window = $(window),
            win_height_padded = $window.height() * 1.1
        $window.on('scroll', revealOnScroll);

        function revealOnScroll() {
            var scrolled = $window.scrollTop(),
                win_height_padded = $window.height() * 1.1;
            $(".revealOnScroll:not(.animated)").each(function() {
                var $this = $(this),
                    offsetTop = $this.offset().top;
                if (scrolled + win_height_padded > offsetTop) {
                    if ($this.data('timeout')) {
                        window.setTimeout(function() {
                            $this.addClass('animated ' + $this.data('animation'));
                        }, parseInt($this.data('timeout'), 10));
                    } else {
                        $this.addClass('animated ' + $this.data('animation'));
                    }
                }
            });
        }
        revealOnScroll();
    });
});
jQuery(window).load(function($) {
    jQuery("#hi-there2").show();
    var hi2 = new Vivus('hi-there2', {
        type: 'scenario-sync',
        duration: 30,
        start: 'inViewport',
        dashGap: 20,
        forceRender: false
    }, function() {})
    jQuery(".preloader").delay(2200).fadeOut("slow");
})
$(function() {
    $('[data-popup-open]').on('click', function(e) {
        var targeted_popup_class = jQuery(this).attr('data-popup-open');
        $('[data-popup="' + targeted_popup_class + '"]').fadeIn(350);
        e.preventDefault();
    });
    $('[data-popup-close]').on('click', function(e) {
        var targeted_popup_class = jQuery(this).attr('data-popup-close');
        $('[data-popup="' + targeted_popup_class + '"]').fadeOut(350);
        e.preventDefault();
    });
});
jQuery(document).ready(function($) {
    $('#menu a[href*=#], #intro a, .header__logo, .footer__logo, .home__downArrow--bounce').click(function(event) {
        event.preventDefault();
        $('html, body').animate({
            scrollTop: $($.attr(this, 'href')).offset().top - 80
        }, 600);
    });
	$('#menu a').click(function(event) {
		$('#toggle').removeClass('on');
	 });

});
$(function() {

    $("form[name='contact--form']").validate({
        rules: {

            name: "required",
            message: "required",
            email: {
                required: true,
                email: true
            },
        },
        messages: {
            name: "Please enter your name",
            message: "Please enter your message",
            email: "Please enter a valid email address",
        },
        submitHandler: function(form) {
            var $form = $(form),
                $error = $('#contact--error'),
                $submit = $form.find('input[type="submit"]'),
                data = {};

            // Collect the fields (including the captcha token) as a plain object.
            $.each($form.serializeArray(), function(i, field) {
                data[field.name] = field.value;
            });

            $error.text('');

            if (!data.access_key || data.access_key.indexOf('YOUR_') === 0) {
                $error.text('The contact form is not configured yet. Please try again later.');
                return false;
            }

            if (!data['h-captcha-response']) {
                //The captcha is not checked
                alert('Please fill the captcha checkbox !');
                return false;
            }

            $submit.prop('disabled', true).val('Sending...');

            $.ajax({
                type: "POST",
                url: $form.attr('action'),
                data: JSON.stringify(data),
                contentType: "application/json",
                dataType: "json",
                success: function() {

                    $form.html("<div id='message'></div>");
                    $('#message').html("<p>Thank you for contacting us. We will get back to you soon!</p>")

                },
                error: function(xhr) {
                    var response = xhr.responseJSON || {},
                        reason = (response.body && response.body.message) || response.message;

                    $error.text(reason || 'Sorry, your message could not be sent. Please try again.');
                    $submit.prop('disabled', false).val('Submit');

                    // A captcha token can only be used once.
                    if (window.hcaptcha) {
                        window.hcaptcha.reset();
                    }
                }
            });
            return false; // required to block normal submit since you used ajax
        }
    });

})