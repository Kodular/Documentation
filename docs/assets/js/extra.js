/**
 * Thanks to @ColinTree for the GitBook Plugin, based on which this script is written
 * https://github.com/ColinTree/gitbook-plugin-ai2-blocks
 */

(function () {
    'use strict';

    const COLOUR_EVENT = '#fda729';
    const COLOUR_METHOD = '#6049b1';
    const COLOUR_GET = '#8bc24a';
    const COLOUR_SET = '#388e3c';

    var ComponentName = "Component";

    var CONF_TEXT_WHEN = 'when';
    var CONF_TEXT_DO = 'do';
    var CONF_TEXT_CALL = 'call';
    var CONF_TEXT_SET = 'set';
    var CONF_SCALE_LEVEL = 1;
    var CONF_MARGIN_LEFT = 0;
    var CONF_MARGIN_TOP = 0;
    var CONF_MARGIN_RIGHT = 0;
    var CONF_MARGIN_BOTTOM = 0;

    // will be increased automatically by getBlock(json)
    var blockIndex = 0;
    var blockId = 'block0';

    function renderAndGetBlock(id, scale, margin_left, margin_top, margin_right, margin_bottom) {
        var workspace = Blockly.inject(id, {
            toolbox: false,
            trashcan: false,
            readOnly: true,
            scrollbars: false
        });
        workspace.setScale(scale);

        var block = workspace.newBlock('renderedBlock_' + id);
        block.initSvg();
        block.moveBy(8 + margin_left, margin_top);
        block.render();

        var metrics = workspace.getMetrics();
        const element = document.getElementById(id);
        element.style.height = metrics.contentHeight + margin_top + margin_bottom + 'px';
        element.style.width = metrics.contentWidth + 8 + margin_left + margin_right + 'px';
        Blockly.svgResize(workspace);
        workspace.render();
        return block;
    }


    // We have the seperate function for the Event block to add styling to the parameters
    // so that they appear in the same colour as in Kodular Creator
    function renderEventBlock(id, params_count) {
        var block = renderAndGetBlock(id, 1, 0, 0, 0, 0, 0);
        for (var i = 0; i < params_count; i++) {
            if (block.getField('VAR' + i)) {
                Blockly.utils.addClass(block.getField('VAR' + i).fieldGroup_, "event-parameter");
            }
        }
    }

    /**
     * Returns the data a required block
     * @param json data about a single block
     * @returns object or null
     */
    function getBlock(json) {
        blockIndex++;
        blockId = 'block' + blockIndex;
        var blockData = JSON.parse(json);
        if (typeof (blockData) != "object") {
            console.error("block info is not a json object");
            return null;
        }
        if (typeof (blockData['componentName']) != "undefined" && blockData['componentName'].length > 0) {
            ComponentName = blockData.componentName;
        }
        return blockData;
    }

    function renderSingleBlockDiv(divElement) {
        var block = getBlock(decodeURI(divElement.getAttribute('value')));
        divElement.setAttribute('id', blockId)
        divElement.style.display = 'block'; // show

        var type = divElement.getAttribute("ai2-block");
        var name = block['name'];
        var scale = block['scale'] || CONF_SCALE_LEVEL;
        var margin_left = block['margin_left'] || block['margin'] || CONF_MARGIN_LEFT;
        var margin_top = block['margin_top'] || block['margin'] || CONF_MARGIN_TOP;
        var margin_right = block['margin_right'] || block['margin'] || CONF_MARGIN_RIGHT;
        var margin_bottom = block['margin_bottom'] || block['margin'] || CONF_MARGIN_BOTTOM;
        if (type == 'method') {
            var param = block['param'] || block['arg'] || [];
            var output = block['output'] === true;

            Blockly.Blocks['renderedBlock_' + blockId] = {
                init: function () {
                    this.appendDummyInput().appendField(CONF_TEXT_CALL).appendField(new Blockly.FieldDropdown([[ComponentName, 'OPTIONNAME']]), 'COMPONENT_SELECTOR').appendField('.' + name);
                    for (var i = 0; i < param.length; i++) {
                        this.appendValueInput('NAME').setAlign(Blockly.ALIGN_RIGHT).appendField(param[i]);
                    }
                    this.setInputsInline(false);
                    if (output) {
                        this.setOutput(true, null);
                    } else {
                        this.setPreviousStatement(true, null);
                        this.setNextStatement(true, null);
                    }
                    this.setColour(COLOUR_METHOD);
                }
            };

            // EVENTS
        } else if (type == 'event') {
            var param = block['param'] || block['arg'] || [];

            Blockly.Blocks['renderedBlock_' + blockId] = {
                init: function () {
                    this.appendDummyInput('').appendField(CONF_TEXT_WHEN).appendField(new Blockly.FieldDropdown([[ComponentName, 'OPTIONNAME']]), "COMPONENT_SELECTOR").appendField('.' + name);
                    if (param.length > 0) {
                        var paramInput = this.appendDummyInput('PARAMETERS').appendField(" ").setAlign(Blockly.ALIGN_LEFT);
                        for (var i = 0; i < param.length; i++) {
                            paramInput.appendField(new Blockly.FieldTextInput(param[i]), 'VAR' + i).appendField(" ");
                        }
                    }
                    this.appendStatementInput("DO").appendField(CONF_TEXT_DO);
                    this.setInputsInline(false);
                    this.setPreviousStatement(false, null);
                    this.setNextStatement(false, null);
                    this.setColour(COLOUR_EVENT);
                    // Trying to render the block here goes into an infinite loop for some reason
                    // renderEventBlock(blockId, param.length);
                    // return;
                }
            };

            // PROPERTIES
        } else if (type == 'property') {
            var getter = block['getter'];
            if (getter !== true && getter !== false) {
                getter = true;
            }

            Blockly.Blocks['renderedBlock_' + blockId] = {
                init: function () {
                    var input;
                    if (getter) {
                        input = this.appendDummyInput();
                        this.setOutput(true, null);
                    } else {
                        input = this.appendValueInput("NAME").appendField(CONF_TEXT_SET);
                        this.setPreviousStatement(true, null);
                        this.setNextStatement(true, null);
                    }
                    input.appendField(new Blockly.FieldDropdown([[ComponentName, 'OPTIONNAME']]), "NAME")
                        .appendField(".")
                        .appendField(new Blockly.FieldDropdown([[name, "OPTIONNAME"]]), "NAME2");
                    this.setColour(getter ? COLOUR_GET : COLOUR_SET);
                    if (!getter) {
                        input.appendField(' to ');
                    }
                }
            };
        } else if (type == 'method') {
            var param = block['param'] || block['arg'] || [];
            var output = block['output'] === true;

            Blockly.Blocks['renderedBlock_' + blockId] = {
                init: function () {
                    this.appendDummyInput().appendField(CONF_TEXT_CALL).appendField(new Blockly.FieldDropdown([[ComponentName, 'OPTIONNAME']]), 'COMPONENT_SELECTOR').appendField('.' + name);
                    for (var i = 0; i < param.length; i++) {
                        this.appendValueInput('NAME').setAlign(Blockly.ALIGN_RIGHT).appendField(param[i]);
                    }
                    this.setInputsInline(false);
                    if (output) {
                        this.setOutput(true, null);
                    } else {
                        this.setPreviousStatement(true, null);
                        this.setNextStatement(true, null);
                    }
                    this.setColour(COLOUR_METHOD);
                }
            };
        }
        if (type == 'event') {
            renderEventBlock(blockId, block['param'].length || 0);
        } else {
            renderAndGetBlock(blockId, scale, margin_left, margin_top, margin_right, margin_bottom);
        }
        divElement.removeAttribute('not-rendered');


    }

    document$.subscribe(function () {
        // Load Videos in the Docs
        document.querySelectorAll('img[alt="YOUTUBE"]').forEach(function (img) {
            const src = img.getAttribute('src');
            const id = src.split('/')[src.split('/').length - 1];
            const video = '<iframe style="width: 100%;height: 450px;" src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0&amp;showinfo=0" frameborder="0" allowfullscreen></iframe>';
            img.outerHTML = video;
        });

        const allBlockDivs = document.querySelectorAll('.block');
        for (let i = 0; i < allBlockDivs.length; i++) {
            renderSingleBlockDiv(allBlockDivs[i]);
        }

        // The header shows the page's title once the page is scrolled: a button over each of them brings the
        // page back to the top, without putting anything in the address
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        document.querySelectorAll('.md-header__topic').forEach(function (topic) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'kd-top-button';
            button.setAttribute('aria-label', 'Back to top');
            button.addEventListener('click', function () {
                window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
            });
            topic.appendChild(button);
        });

        // The search draws itself in a shadow root that the page's styles cannot reach. Its host, the child of the
        // body with a shadow root that holds a stylesheet, is in place as soon as the bundle has run. On a phone
        // the search covers the screen and its close button comes up with a magnifier: there the button is the way back
        const search = Array.from(document.body.children).find(function (el) {
            return el.shadowRoot && el.shadowRoot.querySelector('style');
        });
        if (search) {
            const style = document.createElement('style');
            style.textContent = '@media (max-width: 740px) { button[aria-label="Close search"] > svg { display: none; } button[aria-label="Close search"]::after { content: ""; width: 18px; height: 18px; background-color: rgb(var(--color-foreground)); opacity: 0.5; -webkit-mask: var(--kd-icon-back) no-repeat center / contain; mask: var(--kd-icon-back) no-repeat center / contain; } }';
            search.shadowRoot.appendChild(style);
        }

        // The navigation entries that leave the site open in a new tab
        document.querySelectorAll('.md-nav__link[href^="http"], .md-tabs__link[href^="http"]').forEach(function (link) {
            link.target = '_blank';
            link.rel = 'noopener';
        });
    });
})();
