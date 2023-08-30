<?php

namespace app\tiers\admin\api\controllers;

use app\components\inherits\rest\SController;
use app\enums\ContentStatus;
use app\enums\UserStatus;
use app\enums\UserType;
use app\models\Content;
use app\models\User;

class StatisticController extends SController
{
    public function actionNumbers()
    {
        
        [$selectAdmins, $sqlAdmins] = $this->admins();
        [$selectContents, $sqlContents] = $this->contents();
        $sql = <<< SQL
        SELECT JSON_ARRAY({$selectAdmins},{$selectContents}) as `numbers`
        FROM 
            {$sqlAdmins}, {$sqlContents}
        SQL;
        return db()->createCommand($sql)->queryOne();
    }

    private function admins()
    {
        $user = User::getTableSchema()->name;
        $adminType = UserType::ADMIN->value;
        $status = UserStatus::ACTIVE->value;
        $select = '`admins`.`value`';
        $sql = <<< SQL
        (
            SELECT JSON_OBJECT('name', "Admins", 'count', count(*)) as `value`
            FROM `{$user}` as `u`
            WHERE `u`.`type` = "{$adminType}" AND `u`.`status` = "{$status}"
        ) as `admins` 
        SQL;
        return [$select, $sql];
    }

    private function contents(){
        $content = Content::getTableSchema()->name;
        $status = ContentStatus::ACTIVE->value;
        $select = '`contents`.`value`';
        $sql = <<< SQL
        (
            SELECT JSON_OBJECT('name', "Contents", 'count', count(*)) as `value`
            FROM `{$content}` as `c`
            WHERE `c`.`status` = "{$status}"  
        ) as `contents`
        SQL;
        return [$select, $sql];
    }
}
