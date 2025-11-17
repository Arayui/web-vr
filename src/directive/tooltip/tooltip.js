(function (window) {
  if (window.CustomTooltip) return;

  var style = document.createElement("style");
  style.innerHTML = `
    #custom-tooltip {
      width: max-content;
      height: auto;
      padding: 4px 8px;
      position: fixed;
      left: 0;
      top: 0;
      color: white;
      background-color: rgba(28, 28, 28, 0.8);
      border-radius: 4px;
      font-size: 16px;
      line-height: 1.5;
      transition: opacity 0.15s ease-in-out;
      z-index: 999;
      visibility: hidden;
      user-select: none;
      pointer-events: none;
      opacity: 0;
    }

    #custom-tooltip.open {
      visibility: visible;
      opacity: 1;
    }
  `
  style.id = "custom-tooltip-style";

  window.CustomTooltip = function () {
    var ID = "custom-tooltip";
    var tooltipEl = document.getElementById(ID);

    if (!tooltipEl) {
      tooltipEl = document.createElement("div");
      tooltipEl.id = ID;
      document.body.appendChild(tooltipEl);
      document.body.appendChild(style);
    }

    var fn = {
      calcPosition: function (event) {
        var el = event.target;
        var targetRect = el.getBoundingClientRect();
        var selfRect = tooltipEl.getBoundingClientRect();
        var c_x = event.pageX,
          c_y = event.pageY,
          t_w = targetRect.width,
          s_w = selfRect.width,
          s_h = selfRect.height,
          w_w = window.innerWidth,
          w_h = window.innerHeight;
        var padding = 16;

        var top = c_y + padding,
          left = c_x + padding;
        if (c_x + s_w + padding > w_w) {
          left = w_w - s_w - padding;
        }
        if (c_y + s_h + padding > w_h) {
          top = c_y - s_h - padding;
        }
        return { top, left, width: t_w }
      },
      setText: function (text) {
        tooltipEl.innerText = text;
      },
      swapAttr: function (el, oldAttr, newAttr) {
        if (!(el instanceof HTMLElement)) return;
        const value = el.getAttribute(oldAttr);
        if (!value) return;
        el.setAttribute(newAttr, value);
        el.removeAttribute(oldAttr);
      },
      style: function (rect) {
        tooltipEl.style.maxWidth = rect.width + "px";
        tooltipEl.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
      },
      hide: function () {
        tooltipEl.style.visibility = "hidden";
      }
    }

    // register events
    var timer;
    var lastEl;
    var onMouseLeave = function () {
      timer && clearTimeout(timer);
      tooltipEl.className = "";
      lastEl = undefined;
      lastEl.removeEventListener("mouseleave", onMouseLeave);
    }
    var onMouseMove = function (e) {
      var target = e.target,
        title = target.getAttribute("title") || target.getAttribute("data-title");
      if (target.tagName !== 'TD' || !title) return;
      if (lastEl === target) {
        fn.style(fn.calcPosition(e));
        return;
      };
      tooltipEl.className = "";
      timer && clearTimeout(timer);
      fn.setText(title);
      fn.swapAttr(target, "title", "data-title");
      fn.style(fn.calcPosition(e));
      lastEl = target;
      lastEl.addEventListener("mouseleave", onMouseLeave);
      timer = setTimeout(() => {
        tooltipEl.className = "open";
      }, 800);
    }

    window.addEventListener("mousemove", onMouseMove);
    return function destory() {
      window.removeEventListener("mousemove", onMouseMove);
      tooltipEl.remove();
      style.remove();
      tooltipEl = style = null;
    }
  }
})(window);