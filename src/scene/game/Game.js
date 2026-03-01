/**
 * Creates a new object.
 *
 * @extends rune.scene.Scene
 *
 * @class
 * @classdesc
 *
 * Game scene.
 */
class Game extends rune.scene.Scene {

    /**
     * Calls the constructor method of the super class.
     *
     * @returns {undefined}
     */
    constructor() {
        super();
    }

    /**
     * This method is automatically executed once after the scene is instantiated.
     * The method is used to create objects to be used within the scene.
     *
     * @returns {undefined}
     */
    init() {
        super.init();

        var text = new rune.text.BitmapField("Hello World!");
        text.autoSize = true;
        text.center = this.application.screen.center;

        this.stage.addChild(text);
    }

    /**
     * This method is automatically executed once per "tick". The method is used for
     * calculations such as application logic.
     *
     * @param {number} step Fixed time step.
     *
     * @returns {undefined}
     */
    update(step) {
        super.update(step);
    }

    /**
     * This method is automatically called once just before the scene ends. Use
     * the method to reset references and remove objects that no longer need to
     * exist when the scene is destroyed. The process is performed in order to
     * avoid memory leaks.
     *
     * @returns {undefined}
     */
    dispose() {
        super.dispose();
    }
}
