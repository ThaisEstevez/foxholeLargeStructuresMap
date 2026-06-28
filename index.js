
$(document).ready(function () {

  $(".hide").hide();

  $(".hex-region").click(function () {

    const id = $(this).attr("id");


    $(".hide").hide();

    $(".reachingTrail-text").removeClass("move");

    $("." + id + "-text").fadeIn(300);

    $(".slider").hide();

  });

  $(document).on("click", ".close-btn", function () {

    $(this).parent().hide();

    $(".reachingTrail-text").removeClass("move");

  });

  $(document).on("click", ".close-btn", function () {

    $(".slider").hide();

  });

  $(".occult").hide();

  $(".miniMapIcon").click(function () {

    const id = $(this).attr("id");
    console.log(id);
    $(".occult").hide();

    $("#" + id + "-screenshot").fadeIn(300);

    const region = id.split("-")[1];

    $("." + region + "-text").addClass("move");

  });

  $(document).on("click", ".close-screenshot", function () {

    $(".slider").hide();

    $("." + region + "-text").removeClass("move");
  });

});