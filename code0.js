gdjs.CidadeCode = {};
gdjs.CidadeCode.localVariables = [];
gdjs.CidadeCode.idToCallbackMap = new Map();
gdjs.CidadeCode.GDDetetiveObjects1= [];
gdjs.CidadeCode.GDDetetiveObjects2= [];
gdjs.CidadeCode.GDChao_9595CidadeObjects1= [];
gdjs.CidadeCode.GDChao_9595CidadeObjects2= [];
gdjs.CidadeCode.GDloja_9595penhoresObjects1= [];
gdjs.CidadeCode.GDloja_9595penhoresObjects2= [];
gdjs.CidadeCode.GDDirectionalObjects1= [];
gdjs.CidadeCode.GDDirectionalObjects2= [];


gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDloja_95959595penhoresObjects1Objects = Hashtable.newFrom({"loja_penhores": gdjs.CidadeCode.GDloja_9595penhoresObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDDirectionalObjects1Objects = Hashtable.newFrom({"Directional": gdjs.CidadeCode.GDDirectionalObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDDirectionalObjects1Objects = Hashtable.newFrom({"Directional": gdjs.CidadeCode.GDDirectionalObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDDirectionalObjects1Objects = Hashtable.newFrom({"Directional": gdjs.CidadeCode.GDDirectionalObjects1});
gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDDirectionalObjects1Objects = Hashtable.newFrom({"Directional": gdjs.CidadeCode.GDDirectionalObjects1});
gdjs.CidadeCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").isUsingControl("Down") ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDDetetiveObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").setAnimationName("andar-frente");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").isUsingControl("Up") ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDDetetiveObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").setAnimationName("andar-costas");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDDetetiveObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").setAnimationName("andar-esquerda");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDDetetiveObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").setAnimationName("andar-direita");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( !(gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").getAnimationName() == "andar-frente" ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDDetetiveObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").setAnimationName("parado-frente");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( !(gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").getAnimationName() == "andar-costas" ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDDetetiveObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").setAnimationName("parado-costas");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( !(gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").getAnimationName() == "andar-esquerda" ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDDetetiveObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").setAnimationName("parado-esquerda");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( !(gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CidadeCode.GDDetetiveObjects1.length;i<l;++i) {
    if ( gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").getAnimationName() == "andar-direita" ) {
        isConditionTrue_0 = true;
        gdjs.CidadeCode.GDDetetiveObjects1[k] = gdjs.CidadeCode.GDDetetiveObjects1[i];
        ++k;
    }
}
gdjs.CidadeCode.GDDetetiveObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDDetetiveObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("Animation").setAnimationName("parado-direita");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);
gdjs.copyArray(runtimeScene.getObjects("loja_penhores"), gdjs.CidadeCode.GDloja_9595penhoresObjects1);
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].separateFromObjectsList(gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDloja_95959595penhoresObjects1Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("loja_penhores"), gdjs.CidadeCode.GDloja_9595penhoresObjects1);
{for(var i = 0, len = gdjs.CidadeCode.GDloja_9595penhoresObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDloja_9595penhoresObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);
gdjs.copyArray(runtimeScene.getObjects("loja_penhores"), gdjs.CidadeCode.GDloja_9595penhoresObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.CidadeCode.GDDetetiveObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDetetiveObjects1[0].getPointY("")) < (( gdjs.CidadeCode.GDloja_9595penhoresObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDloja_9595penhoresObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.CidadeCode.GDDetetiveObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDetetiveObjects1[0].getPointX("")) > (( gdjs.CidadeCode.GDloja_9595penhoresObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDloja_9595penhoresObjects1[0].getPointX("")) - (( gdjs.CidadeCode.GDloja_9595penhoresObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDloja_9595penhoresObjects1[0].getWidth()) / 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.CidadeCode.GDDetetiveObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDetetiveObjects1[0].getPointX("")) < (( gdjs.CidadeCode.GDloja_9595penhoresObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDloja_9595penhoresObjects1[0].getPointX("")) + (( gdjs.CidadeCode.GDloja_9595penhoresObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDloja_9595penhoresObjects1[0].getWidth()) / 2);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.CidadeCode.GDloja_9595penhoresObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDloja_9595penhoresObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDloja_9595penhoresObjects1[i].getBehavior("Opacity").setOpacity(150);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.CidadeCode.GDDetetiveObjects1.length !== 0 ? gdjs.CidadeCode.GDDetetiveObjects1[0] : null), true, "Cidade", 0);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.CidadeCode.GDDetetiveObjects1.length !== 0 ? gdjs.CidadeCode.GDDetetiveObjects1[0] : null), true, "Chao", 0);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.CidadeCode.GDDetetiveObjects1.length !== 0 ? gdjs.CidadeCode.GDDetetiveObjects1[0] : null), true, "Detalhes", 0);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.CidadeCode.GDDetetiveObjects1.length !== 0 ? gdjs.CidadeCode.GDDetetiveObjects1[0] : null), true, "Efeitos", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Directional"), gdjs.CidadeCode.GDDirectionalObjects1);
{for(var i = 0, len = gdjs.CidadeCode.GDDirectionalObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDirectionalObjects1[i].getBehavior("Animation").setAnimationName("Normal");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Directional"), gdjs.CidadeCode.GDDirectionalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDDirectionalObjects1Objects, runtimeScene, false, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "Interface", 0) < (( gdjs.CidadeCode.GDDirectionalObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDirectionalObjects1[0].getCenterXInScene()) - (( gdjs.CidadeCode.GDDirectionalObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDirectionalObjects1[0].getWidth()) / 6);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);
/* Reuse gdjs.CidadeCode.GDDirectionalObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDirectionalObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDirectionalObjects1[i].getBehavior("Animation").setAnimationName("Left");
}
}
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Directional"), gdjs.CidadeCode.GDDirectionalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDDirectionalObjects1Objects, runtimeScene, false, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "Interface", 0) > (( gdjs.CidadeCode.GDDirectionalObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDirectionalObjects1[0].getCenterXInScene()) + (( gdjs.CidadeCode.GDDirectionalObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDirectionalObjects1[0].getWidth()) / 6);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);
/* Reuse gdjs.CidadeCode.GDDirectionalObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDirectionalObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDirectionalObjects1[i].getBehavior("Animation").setAnimationName("Right");
}
}
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Directional"), gdjs.CidadeCode.GDDirectionalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDDirectionalObjects1Objects, runtimeScene, false, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "Interface", 0) < (( gdjs.CidadeCode.GDDirectionalObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDirectionalObjects1[0].getCenterYInScene()) - (( gdjs.CidadeCode.GDDirectionalObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDirectionalObjects1[0].getHeight()) / 6);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);
/* Reuse gdjs.CidadeCode.GDDirectionalObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDirectionalObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDirectionalObjects1[i].getBehavior("Animation").setAnimationName("Up");
}
}
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").simulateUpKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Directional"), gdjs.CidadeCode.GDDirectionalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CidadeCode.mapOfGDgdjs_9546CidadeCode_9546GDDirectionalObjects1Objects, runtimeScene, false, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "Interface", 0) > (( gdjs.CidadeCode.GDDirectionalObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDirectionalObjects1[0].getCenterYInScene()) + (( gdjs.CidadeCode.GDDirectionalObjects1.length === 0 ) ? 0 :gdjs.CidadeCode.GDDirectionalObjects1[0].getHeight()) / 6);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Detetive"), gdjs.CidadeCode.GDDetetiveObjects1);
/* Reuse gdjs.CidadeCode.GDDirectionalObjects1 */
{for(var i = 0, len = gdjs.CidadeCode.GDDirectionalObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDirectionalObjects1[i].getBehavior("Animation").setAnimationName("Down");
}
}
{for(var i = 0, len = gdjs.CidadeCode.GDDetetiveObjects1.length ;i < len;++i) {
    gdjs.CidadeCode.GDDetetiveObjects1[i].getBehavior("TopDownMovement").simulateDownKey();
}
}
}

}


};

gdjs.CidadeCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.CidadeCode.GDDetetiveObjects1.length = 0;
gdjs.CidadeCode.GDDetetiveObjects2.length = 0;
gdjs.CidadeCode.GDChao_9595CidadeObjects1.length = 0;
gdjs.CidadeCode.GDChao_9595CidadeObjects2.length = 0;
gdjs.CidadeCode.GDloja_9595penhoresObjects1.length = 0;
gdjs.CidadeCode.GDloja_9595penhoresObjects2.length = 0;
gdjs.CidadeCode.GDDirectionalObjects1.length = 0;
gdjs.CidadeCode.GDDirectionalObjects2.length = 0;

gdjs.CidadeCode.eventsList0(runtimeScene);
gdjs.CidadeCode.GDDetetiveObjects1.length = 0;
gdjs.CidadeCode.GDDetetiveObjects2.length = 0;
gdjs.CidadeCode.GDChao_9595CidadeObjects1.length = 0;
gdjs.CidadeCode.GDChao_9595CidadeObjects2.length = 0;
gdjs.CidadeCode.GDloja_9595penhoresObjects1.length = 0;
gdjs.CidadeCode.GDloja_9595penhoresObjects2.length = 0;
gdjs.CidadeCode.GDDirectionalObjects1.length = 0;
gdjs.CidadeCode.GDDirectionalObjects2.length = 0;


return;

}

gdjs['CidadeCode'] = gdjs.CidadeCode;
