
$(document).ready(function(){

  $(".hide").hide();

  $(".hex-region").click(function(){

    const id = $(this).attr("id");
    

    $(".hide").hide();

    $("." + id + "-text").fadeIn(300);

    $(".reachingTrail-screenshot").hide();

  });

  $(document).on("click", ".close-btn", function(){

    $(this).parent().hide();

    $(".reachingTrail-text").removeClass("move");

  });

  $(document).on("click", ".close-btn", function(){

    $(".reachingTrail-screenshot").hide();
  });

  $(".occult").hide();

  $(".weather-reachingTrail-1").click(function(){

    $(".occult").hide();

    $(".reachingTrail-screenshot").fadeIn(300);

    $(".reachingTrail-text").addClass("move");;

  });

  $(document).on("click", ".close-screenshot", function(){

    $("#slider").hide();
    
    $(".reachingTrail-text").removeClass("move");
  });

});