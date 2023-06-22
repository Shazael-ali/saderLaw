<?php

namespace app\twig\tags;

use Twig\TokenParser\AbstractTokenParser;
use Twig\Token;
use Twig\Node\Node;

/**
 * Write javascript code
 *
 *  {% script %}
 *    content here...
 *  {% endscript %}
 *
 * @internal
 */
class ScriptTokenParser extends AbstractTokenParser
{
    public function parse(Token $token): Node
    {
        $stream = $this->parser->getStream();
        $props = ['ready', 'isolated'];
        $params = [
            'ready' => false,
            'isolated' => false,
        ];
        while (true) {
            if ($name = $stream->nextIf(Token::NAME_TYPE)?->getValue()) {
                $value = true;
                if ($stream->nextIf(Token::OPERATOR_TYPE, '=')) {
                    $value = $stream->nextIf(Token::STRING_TYPE)?->getValue()
                        ?? $stream->nextIf(Token::NUMBER_TYPE)?->getValue()
                        ?? $stream->nextIf(Token::TEXT_TYPE)?->getValue()
                        ?? $stream->nextIf(Token::ARROW_TYPE)?->getValue()
                        ?? $stream->nextIf(Token::VAR_START_TYPE)?->getValue()
                        ?? $stream->getCurrent()->getValue();
                } elseif (!in_array($name, $props)) {
                    $value = $name;
                }
                $params[$name] = $value;
                $next = $stream->next()->getValue();
                if (empty($next)) {
                    break;
                } elseif ($next != ',') {
                    $stream->next();
                }
            } else {
                $stream->next();
                break;
            }
        }
        $stream->expect(Token::BLOCK_END_TYPE);
        $body = $this->parser->subparse([$this, 'decideScriptEnd'], true);
        $stream->expect(Token::BLOCK_END_TYPE);


        return new ScriptNode($body, $params, $token->getLine(), $this->getTag());
    }

    public function getTag(): string
    {
        return 'script';
    }

    public function decideScriptEnd(Token $token): bool
    {
        return $token->test('endscript');
    }
}
