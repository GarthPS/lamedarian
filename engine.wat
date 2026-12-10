(module
  (func (export "integrate_position")
    (param $x f64) (param $velocity f64) (param $dt f64)
    (param $minimum f64) (param $maximum f64)
    (result f64)
    (local $next f64)
    local.get $x
    local.get $velocity
    local.get $dt
    f64.mul
    f64.add
    local.tee $next
    local.get $minimum
    f64.lt
    (if (result f64)
      (then local.get $minimum)
      (else
        local.get $next
        local.get $maximum
        f64.gt
        (if (result f64)
          (then local.get $maximum)
          (else local.get $next)))))

  (func (export "can_hit")
    (param $distance f64) (param $vertical f64) (param $crouching i32)
    (result i32)
    local.get $distance
    f64.const 16
    f64.gt
    local.get $distance
    f64.const 112
    f64.lt
    i32.and
    local.get $vertical
    f64.const 92
    f64.lt
    i32.and
    local.get $crouching
    i32.eqz
    i32.and))
