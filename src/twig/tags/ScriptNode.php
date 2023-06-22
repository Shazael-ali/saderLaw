<?php

namespace app\twig\tags;

use Twig\Compiler;
use Twig\Node\Node;
use yii\web\View;

class ScriptNode extends Node
{
    public function __construct(Node $body, public array $params, int $lineno, string $tag = null)
    {
        parent::__construct(['body' => $body], [], $lineno, $tag);
    }

    public function compile(Compiler $compiler)
    {
        // $ready = $this->params['ready'];
        // $isolated = $this->params['isolated'];
        // unset($this->params['ready'], $this->params['isolated']);
        // $c = $compiler
        //     ->addDebugInfo($this)
        //     ->write('echo "<script>\n";');
        // if ($ready) {
        //     $c->write('echo "window.onload = function(){\n";');
        // }
        // /*if ($isolated) {
        //     $c->write('echo ";(function(' . implode(',', array_keys($this->params)).'){\n";');
        // }*/
        // $c->write($this->getNode('body'));
        // /*if ($isolated) {
        //     $c->write('echo "})(' . implode(',',array_map(function ($var) {
        //         return '".(isset($' . $var . ')?json_encode($'.$var.'):json_encode('.$var.'))."';
        //     }, array_values($this->params))).');\n";');
        // }*/
        // if ($ready) {
        //     $c->write('echo "};\n";');
        // }
        // //->subcompile($this->getNode('body'))
        // $c->write('echo "</script>\n";');

        $ready = $this->params['ready'] ?? false;
        $isolated = $this->params['isolated'] ?? false;

        $script = $this->getNode('body');
        if ($isolated) {
            $keys = implode(',', array_keys($this->params));
            $values = implode(',', array_map(function ($var) {
                return 'json_encode(' . $var . ')';
            }, array_values($this->params)));
            $script = <<< JS
                ;(function({$keys}){})({$values})
            JS;
        }

        view()->registerJs($script, $ready ? View::POS_READY : View::POS_END);
    }
}
